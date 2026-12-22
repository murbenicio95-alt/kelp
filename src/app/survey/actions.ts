"use server";

import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import {
  ACTIVITY_LEVELS,
  ALLERGIES_MAX_LENGTH,
  EATING_STYLES,
  GOALS,
  isSurveyStep,
  nextStep,
  PRACTICE_TOPICS,
  type SurveyAnswers,
  type SurveyStep,
  TRAINING_PLACES,
  WORKOUT_MINUTES,
} from "@/lib/survey";
import { es } from "@/messages/es";

const t = es.survey.errors;

export type SurveyState = {
  /** A problem with the answer on this screen. */
  error?: string;
  /** A problem that is not about the answer. */
  formError?: string;
  /** What was typed, to keep it on screen after an error. */
  values?: Record<string, string>;
  /** The last answer is saved. The form then loads /today. */
  done?: boolean;
};

type Parsed = { patch: Partial<SurveyAnswers> } | { error: string };

const text = (formData: FormData, name: string) => {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
};

/** Accepts a decimal comma. Empty is null, anything unreadable is NaN. */
const number = (formData: FormData, name: string) => {
  const value = text(formData, name).replace(",", ".");
  if (!value) return null;
  return /^\d+(\.\d+)?$/.test(value) ? Number(value) : NaN;
};

const oneOf = <T extends string>(options: readonly T[], value: string) =>
  options.find((option) => option === value) ?? null;

const parseBirthday = (formData: FormData): Parsed => {
  const [year, month, day] = ["year", "month", "day"].map(
    (name) => number(formData, name) ?? NaN,
  );
  const date = new Date(Date.UTC(year, month - 1, day));
  const isReal =
    year >= 1900 &&
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;
  if (!isReal) return { error: t.birthday };

  // UTC, like current_date in the database.
  const now = new Date();
  if (date > now) return { error: t.future };
  const hadBirthday =
    now.getUTCMonth() > month - 1 ||
    (now.getUTCMonth() === month - 1 && now.getUTCDate() >= day);
  const age = now.getUTCFullYear() - year - (hadBirthday ? 0 : 1);
  // Return before anything reaches the database: this date must not be kept.
  if (age < 13) return { error: t.underAge };

  return { patch: { birth_date: date.toISOString().slice(0, 10) } };
};

const parseMeasure = (
  column: "height_cm" | "weight_kg" | "sleep_hours",
  value: number | null,
  min: number,
  max: number,
): Parsed => {
  if (value === null) return { patch: { [column]: null } };
  const rounded = Math.round(value * 10) / 10;
  return rounded >= min && rounded <= max
    ? { patch: { [column]: rounded } }
    : { error: t.number };
};

const parseHeight = (formData: FormData): Parsed => {
  if (text(formData, "unit") !== "ft") {
    return parseMeasure("height_cm", number(formData, "cm"), 90, 250);
  }
  const feet = number(formData, "feet");
  const inches = number(formData, "inches");
  if (feet === null && inches === null) return { patch: { height_cm: null } };
  if (feet === null || (inches ?? 0) >= 12) return { error: t.number };
  const cm = (feet * 12 + (inches ?? 0)) * 2.54;
  return parseMeasure("height_cm", cm, 90, 250);
};

const parseWeight = (formData: FormData): Parsed => {
  if (formData.get("preferNot") === "on") return { patch: { weight_kg: null } };
  const weight = number(formData, "weight");
  const isPounds = text(formData, "unit") === "lb";
  const kg = weight !== null && isPounds ? weight * 0.45359237 : weight;
  return parseMeasure("weight_kg", kg, 25, 350);
};

const parse = (step: SurveyStep, formData: FormData): Parsed => {
  const choice = text(formData, "choice");
  const choices = formData.getAll("choice");

  switch (step) {
    case "birthday":
      return parseBirthday(formData);
    case "training":
      return { patch: { training_place: oneOf(TRAINING_PLACES, choice) } };
    case "height":
      return parseHeight(formData);
    case "weight":
      return parseWeight(formData);
    case "activity":
      return { patch: { activity_level: oneOf(ACTIVITY_LEVELS, choice) } };
    case "goals":
      return { patch: { goals: GOALS.filter((v) => choices.includes(v)) } };
    case "practice":
      return {
        patch: {
          practice_topics: PRACTICE_TOPICS.filter((v) => choices.includes(v)),
        },
      };
    case "sleep":
      return parseMeasure("sleep_hours", number(formData, "hours"), 1, 24);
    case "eating":
      return { patch: { eating_style: oneOf(EATING_STYLES, choice) } };
    case "allergies": {
      const allergies = text(formData, "allergies");
      return allergies.length > ALLERGIES_MAX_LENGTH
        ? { error: t.tooLong }
        : { patch: { allergies: allergies || null } };
    }
    case "workout-time": {
      const minutes = oneOf(WORKOUT_MINUTES, choice);
      return { patch: { workout_minutes: minutes && Number(minutes) } };
    }
  }
};

/** Saves one question and opens the next. Skipping keeps any older answer. */
export async function saveStep(
  step: SurveyStep,
  _previous: SurveyState,
  formData: FormData,
): Promise<SurveyState> {
  const user = await requireUser();
  // Arguments of a server action come from the browser, whatever their type.
  if (!isSurveyStep(step)) return { formError: t.generic };

  const values: Record<string, string> = {};
  for (const [name, value] of formData) {
    if (typeof value === "string" && !name.startsWith("$")) {
      values[name] = value;
    }
  }

  const supabase = await createClient();
  if (!supabase) return { values, formError: t.generic };

  const isSkipped = formData.get("intent") === "skip" && step !== "birthday";
  let patch: Partial<SurveyAnswers> = {};
  if (isSkipped) {
    if (step === "training") patch.training_place = "gym";
  } else {
    const parsed = parse(step, formData);
    if ("error" in parsed) return { values, error: parsed.error };
    patch = parsed.patch;
  }
  // The last question is the same for every age.
  if (!nextStep(step, false)) patch.completed_at = new Date().toISOString();

  const columns = "is_under_18, completed_at";
  const table = supabase.from("survey_answers");
  const query =
    step === "birthday"
      ? table.upsert({ user_id: user.id, ...patch }).select(columns)
      : Object.keys(patch).length > 0
        ? table.update(patch).eq("user_id", user.id).select(columns)
        : table.select(columns).eq("user_id", user.id);
  const { data, error } = await query.maybeSingle<
    Pick<SurveyAnswers, "is_under_18" | "completed_at">
  >();

  // No row means nothing was saved: Supabase does not report that as an error.
  const next = data && nextStep(step, data.is_under_18);
  if (error || !data || (!next && !data.completed_at)) {
    console.error("Saving the survey failed:", step, error?.code ?? "no row");
    return { values, formError: t.notSaved };
  }

  if (next) redirect(`/survey/${next}`);
  return { done: true };
}

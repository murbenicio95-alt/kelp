"use client";

import { type ReactNode, useActionState, useEffect, useState } from "react";
import {
  FieldError,
  FormError,
  SubmitButton,
  TextField,
} from "@/app/(auth)/fields";
import {
  ACTIVITY_LEVELS,
  ALLERGIES_MAX_LENGTH,
  EATING_STYLES,
  goalsFor,
  PRACTICE_TOPICS,
  type SurveyAnswers,
  type SurveyStep,
  TRAINING_PLACES,
  WORKOUT_MINUTES,
} from "@/lib/survey";
import { es } from "@/messages/es";
import { saveStep, type SurveyState } from "../actions";

const t = es.survey;

type QuestionProps = { answers: SurveyAnswers | null; state: SurveyState };

const Heading = ({ title, intro }: { title: string; intro?: string }) => (
  <>
    <h1 className="text-3xl font-bold">{title}</h1>
    {intro && <p className="mt-3 leading-7 text-muted">{intro}</p>}
  </>
);

const Note = ({ children }: { children: ReactNode }) => (
  <p className="mt-4 text-sm leading-6 text-muted">{children}</p>
);

/** Radio buttons, or checkboxes when `multiple` is set. */
const Choices = <T extends string>({
  title,
  intro,
  options,
  labels,
  hints,
  selected,
  multiple = false,
}: {
  title: string;
  intro?: string;
  options: readonly T[];
  labels: Record<T, string>;
  hints?: Record<T, string>;
  selected: readonly string[];
  multiple?: boolean;
}) => (
  <fieldset>
    <legend>
      <Heading title={title} intro={intro} />
    </legend>
    <div className="mt-6 flex flex-col gap-3">
      {options.map((option) => (
        <label
          key={option}
          className="flex min-h-14 cursor-pointer items-center gap-4 rounded-2xl border border-line bg-background px-4 py-3 has-checked:border-accent"
        >
          <input
            type={multiple ? "checkbox" : "radio"}
            name="choice"
            value={option}
            defaultChecked={selected.includes(option)}
            className="size-6 shrink-0 accent-accent"
          />
          <span>
            <span className="font-medium">{labels[option]}</span>
            {hints && (
              <span className="block text-sm text-muted">{hints[option]}</span>
            )}
          </span>
        </label>
      ))}
    </div>
  </fieldset>
);

const UnitSwitch = <T extends string>({
  label,
  units,
  unit,
  onChange,
}: {
  label: string;
  units: Record<T, string>;
  unit: T;
  onChange: (unit: T) => void;
}) => (
  <fieldset className="mt-6">
    <legend className="sr-only">{label}</legend>
    <div className="flex gap-6">
      {(Object.keys(units) as T[]).map((value) => (
        <label
          key={value}
          className="flex min-h-11 cursor-pointer items-center gap-2"
        >
          <input
            type="radio"
            name="unit"
            value={value}
            checked={unit === value}
            onChange={() => onChange(value)}
            className="size-6 accent-accent"
          />
          {units[value]}
        </label>
      ))}
    </div>
  </fieldset>
);

const Birthday = ({ answers, state }: QuestionProps) => {
  const [year, month, day] = answers?.birth_date.split("-") ?? [];
  const values = state.values ?? {
    year,
    month: month && String(Number(month)),
    day: day && String(Number(day)),
  };
  const field = {
    "aria-invalid": Boolean(state.error),
    "aria-describedby": state.error ? "answer-error" : undefined,
    className:
      "mt-2 block min-h-11 w-full rounded-xl border border-muted bg-background px-3 text-foreground aria-invalid:border-error",
  };

  return (
    <>
      <Heading title={t.birthday.title} intro={t.birthday.intro} />
      <div className="mt-6 grid grid-cols-[1fr_2fr_1.3fr] gap-3">
        <div>
          <label htmlFor="day" className="font-medium">
            {t.birthday.day}
          </label>
          <input
            id="day"
            name="day"
            inputMode="numeric"
            autoComplete="bday-day"
            maxLength={2}
            defaultValue={values.day}
            {...field}
          />
        </div>
        <div>
          <label htmlFor="month" className="font-medium">
            {t.birthday.month}
          </label>
          {/* The key makes React apply a new default after an error. */}
          <select
            key={values.month}
            id="month"
            name="month"
            autoComplete="bday-month"
            defaultValue={values.month ?? ""}
            {...field}
          >
            <option value="" />
            {t.birthday.months.map((name, index) => (
              <option key={name} value={index + 1}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="year" className="font-medium">
            {t.birthday.year}
          </label>
          <input
            id="year"
            name="year"
            inputMode="numeric"
            autoComplete="bday-year"
            maxLength={4}
            defaultValue={values.year}
            {...field}
          />
        </div>
      </div>
    </>
  );
};

const Height = ({ answers, state }: QuestionProps) => {
  const [unit, setUnit] = useState<keyof typeof t.body.heightUnits>("cm");
  const values = state.values;
  const invalid = Boolean(state.error);

  return (
    <>
      <Heading title={t.body.title} intro={t.body.intro} />
      <UnitSwitch
        label={t.body.height}
        units={t.body.heightUnits}
        unit={unit}
        onChange={setUnit}
      />
      <div className="mt-3">
        {unit === "cm" ? (
          <TextField
            key="cm"
            label={t.body.height}
            name="cm"
            inputMode="decimal"
            defaultValue={values?.cm ?? answers?.height_cm ?? ""}
            aria-invalid={invalid}
          />
        ) : (
          <fieldset>
            <legend className="font-medium">{t.body.height}</legend>
            <div className="mt-2 grid grid-cols-2 gap-3">
              <TextField
                label={t.body.feet}
                name="feet"
                inputMode="numeric"
                defaultValue={values?.feet}
                aria-invalid={invalid}
              />
              <TextField
                label={t.body.inches}
                name="inches"
                inputMode="decimal"
                defaultValue={values?.inches}
                aria-invalid={invalid}
              />
            </div>
          </fieldset>
        )}
      </div>
    </>
  );
};

const Weight = ({ answers, state }: QuestionProps) => {
  const [unit, setUnit] = useState<keyof typeof t.body.weightUnits>("kg");
  const saved = unit === "kg" ? answers?.weight_kg : undefined;

  return (
    <>
      <Heading title={t.body.title} intro={t.body.intro} />
      <UnitSwitch
        label={t.body.weight}
        units={t.body.weightUnits}
        unit={unit}
        onChange={setUnit}
      />
      <div className="mt-3">
        <TextField
          key={unit}
          label={t.body.weight}
          name="weight"
          inputMode="decimal"
          defaultValue={
            state.values?.unit === unit ? state.values.weight : (saved ?? "")
          }
          aria-invalid={Boolean(state.error)}
        />
      </div>
      <label className="mt-4 flex min-h-11 cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          name="preferNot"
          className="size-6 shrink-0 accent-accent"
        />
        {t.body.preferNot}
      </label>
      <Note>{t.body.note}</Note>
    </>
  );
};

const Question = ({
  step,
  answers,
  state,
}: QuestionProps & { step: SurveyStep }) => {
  switch (step) {
    case "birthday":
      return <Birthday answers={answers} state={state} />;
    case "training":
      return (
        <Choices
          title={t.training.title}
          options={TRAINING_PLACES}
          labels={t.training.options}
          hints={t.training.hints}
          selected={[answers?.training_place ?? ""]}
        />
      );
    case "height":
      return <Height answers={answers} state={state} />;
    case "weight":
      return <Weight answers={answers} state={state} />;
    case "activity":
      return (
        <Choices
          title={t.activity.title}
          options={ACTIVITY_LEVELS}
          labels={t.activity.options}
          selected={[answers?.activity_level ?? ""]}
        />
      );
    case "goals":
      return (
        <Choices
          multiple
          title={t.goals.title}
          intro={t.goals.intro}
          options={goalsFor(answers?.is_under_18 ?? false)}
          labels={t.goals.options}
          selected={answers?.goals ?? []}
        />
      );
    case "practice":
      return (
        <>
          <Choices
            multiple
            title={t.practice.title}
            options={PRACTICE_TOPICS}
            labels={t.practice.options}
            selected={answers?.practice_topics ?? []}
          />
          <Note>{t.practice.note}</Note>
        </>
      );
    case "sleep":
      return (
        <>
          <Heading title={t.sleep.title} />
          <div className="mt-6">
            <TextField
              label={t.sleep.label}
              name="hours"
              inputMode="decimal"
              defaultValue={state.values?.hours ?? answers?.sleep_hours ?? ""}
              aria-invalid={Boolean(state.error)}
            />
          </div>
        </>
      );
    case "eating":
      return (
        <Choices
          title={t.eating.title}
          options={EATING_STYLES}
          labels={t.eating.options}
          selected={[answers?.eating_style ?? ""]}
        />
      );
    case "allergies":
      return (
        <>
          <h1 className="text-3xl font-bold">
            <label htmlFor="allergies">{t.allergies.title}</label>
          </h1>
          <textarea
            id="allergies"
            name="allergies"
            rows={3}
            maxLength={ALLERGIES_MAX_LENGTH}
            defaultValue={state.values?.allergies ?? answers?.allergies ?? ""}
            className="mt-6 block w-full rounded-xl border border-muted bg-background px-4 py-3 text-foreground"
          />
        </>
      );
    case "workout-time":
      return (
        <Choices
          title={t.workoutTime.title}
          options={WORKOUT_MINUTES}
          labels={t.workoutTime.options}
          selected={[String(answers?.workout_minutes ?? "")]}
        />
      );
  }
};

export const SurveyForm = ({
  step,
  answers,
  position,
  total,
}: {
  step: SurveyStep;
  answers: SurveyAnswers | null;
  position: number;
  total: number;
}) => {
  const [state, action, pending] = useActionState(
    saveStep.bind(null, step),
    {},
  );
  const isTraining = step === "training";
  const isBusy = pending || state.done;

  // A full page load, not a redirect: if /today sent this person to the survey
  // earlier in the visit, Next.js keeps that page and repeats its old redirect.
  useEffect(() => {
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    if (state.done) window.location.assign("/today");
  }, [state.done]);

  return (
    <form action={action} noValidate>
      <p className="mb-4 text-sm text-muted">
        {t.progress(position, total)}
        {isTraining && ` ${t.skipHint}`}
      </p>
      <Question step={step} answers={answers} state={state} />
      <div role="alert">
        <FieldError id="answer-error" message={state.error} />
      </div>
      <div className="mt-6 flex flex-col gap-3">
        <FormError message={state.formError} />
        <SubmitButton disabled={isBusy}>
          {isTraining ? t.next : t.continue}
        </SubmitButton>
        {step !== "birthday" && (
          <button
            type="submit"
            name="intent"
            value="skip"
            disabled={isBusy}
            className="glass-button min-h-12 w-full px-4 font-semibold disabled:cursor-wait disabled:opacity-70"
          >
            {isTraining ? t.useDefault : t.skip}
          </button>
        )}
      </div>
    </form>
  );
};

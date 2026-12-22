// Option values must match the checks in supabase/migrations.
export const TRAINING_PLACES = ["home", "gym", "both"] as const;
export const ACTIVITY_LEVELS = ["low", "medium", "high"] as const;
export const GOALS = [
  "build_muscle",
  "lose_fat",
  "grooming",
  "skin",
  "confidence",
  "meet_people",
  "calm_sleep",
  "style",
] as const;
export const PRACTICE_TOPICS = [
  "new_people",
  "friends",
  "public_speaking",
  "interviews",
] as const;
export const EATING_STYLES = [
  "none",
  "vegetarian",
  "vegan",
  "halal",
  "kosher",
] as const;
export const WORKOUT_MINUTES = ["20", "30", "45", "60"] as const;
export const ALLERGIES_MAX_LENGTH = 300;

export type SurveyAnswers = {
  birth_date: string;
  is_under_18: boolean;
  training_place: (typeof TRAINING_PLACES)[number] | null;
  height_cm: number | null;
  weight_kg: number | null;
  activity_level: (typeof ACTIVITY_LEVELS)[number] | null;
  goals: (typeof GOALS)[number][] | null;
  practice_topics: (typeof PRACTICE_TOPICS)[number][] | null;
  sleep_hours: number | null;
  eating_style: (typeof EATING_STYLES)[number] | null;
  allergies: string | null;
  workout_minutes: number | null;
  completed_at: string | null;
};

/** The questions in order, each with the column it fills. */
const STEP_COLUMNS = {
  birthday: "birth_date",
  training: "training_place",
  height: "height_cm",
  weight: "weight_kg",
  activity: "activity_level",
  goals: "goals",
  practice: "practice_topics",
  sleep: "sleep_hours",
  eating: "eating_style",
  allergies: "allergies",
  "workout-time": "workout_minutes",
} as const satisfies Record<string, keyof SurveyAnswers>;

export type SurveyStep = keyof typeof STEP_COLUMNS;

const STEPS = Object.keys(STEP_COLUMNS) as SurveyStep[];

export const isSurveyStep = (value: unknown): value is SurveyStep =>
  STEPS.some((step) => step === value);

/** Teens get no body-weight targets, so they are not asked their weight. */
export const stepsFor = (isUnder18: boolean) =>
  isUnder18 ? STEPS.filter((step) => step !== "weight") : STEPS;

export const goalsFor = (isUnder18: boolean) =>
  isUnder18 ? GOALS.filter((goal) => goal !== "lose_fat") : GOALS;

/** Undefined after the last question. */
export const nextStep = (step: SurveyStep, isUnder18: boolean) =>
  STEPS.slice(STEPS.indexOf(step) + 1).find((later) =>
    stepsFor(isUnder18).includes(later),
  );

/** Where to open the survey: after the last answer, or at the start. */
export const resumeStep = (answers: SurveyAnswers | null): SurveyStep => {
  if (!answers || answers.completed_at) return "birthday";
  const last = STEPS.findLast((step) => answers[STEP_COLUMNS[step]] !== null);
  return (last && nextStep(last, answers.is_under_18)) ?? "birthday";
};

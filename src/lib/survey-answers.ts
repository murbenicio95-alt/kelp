import "server-only";
import { createClient } from "./supabase/server";
import type { SurveyAnswers } from "./survey";

/** Call requireUser() first. `failed` means the database could not be read. */
export async function getSurveyAnswers(
  userId: string,
): Promise<{ answers: SurveyAnswers | null; failed: boolean }> {
  const supabase = await createClient();
  if (!supabase) return { answers: null, failed: true };

  const { data, error } = await supabase
    .from("survey_answers")
    .select()
    .eq("user_id", userId)
    .maybeSingle<SurveyAnswers>();
  if (error) console.error("Reading the survey failed:", error.code);
  return { answers: data, failed: Boolean(error) };
}

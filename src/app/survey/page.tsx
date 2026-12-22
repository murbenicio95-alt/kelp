import { Suspense } from "react";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { resumeStep } from "@/lib/survey";
import { getSurveyAnswers } from "@/lib/survey-answers";

const Resume = async () => {
  const user = await requireUser();
  const { answers } = await getSurveyAnswers(user.id);
  redirect(`/survey/${resumeStep(answers)}`);
};

/** Opens the first question that still needs an answer. */
export default function SurveyPage() {
  return (
    <Suspense>
      <Resume />
    </Suspense>
  );
}

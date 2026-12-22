import { Suspense } from "react";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { resumeStep } from "@/lib/survey";
import { getSurveyAnswers } from "@/lib/survey-answers";
import { es } from "@/messages/es";

const Resume = async () => {
  const user = await requireUser();
  const { answers, failed } = await getSurveyAnswers(user.id);
  if (failed) {
    return (
      <p role="alert" className="text-error">
        {es.survey.errors.generic}
      </p>
    );
  }
  redirect(answers?.completed_at ? "/today" : `/survey/${resumeStep(answers)}`);
};

/** Opens the next question, or /today once the survey is finished. */
export default function SurveyPage() {
  return (
    <Suspense>
      <Resume />
    </Suspense>
  );
}

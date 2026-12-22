import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { isSurveyStep, stepsFor } from "@/lib/survey";
import { getSurveyAnswers } from "@/lib/survey-answers";
import { es } from "@/messages/es";
import { SurveyForm } from "./SurveyForm";

type Props = PageProps<"/survey/[step]">;

const Question = async ({ params }: Pick<Props, "params">) => {
  const { step } = await params;
  if (!isSurveyStep(step)) notFound();

  const user = await requireUser();
  const { answers, failed } = await getSurveyAnswers(user.id);
  if (failed) {
    return (
      <p role="alert" className="text-error">
        {es.survey.errors.generic}
      </p>
    );
  }
  if (!answers && step !== "birthday") redirect("/survey/birthday");

  const steps = stepsFor(answers?.is_under_18 ?? false);
  const position = steps.indexOf(step) + 1;
  if (position === 0) redirect("/survey");

  return (
    <SurveyForm
      key={step}
      step={step}
      answers={answers}
      position={position}
      total={steps.length}
    />
  );
};

export default function SurveyStepPage({ params }: Props) {
  return (
    <Suspense>
      <Question params={params} />
    </Suspense>
  );
}

"use client";

import { useActionState } from "react";
import { es } from "@/messages/es";
import { signUp } from "../actions";
import { FieldError, FormError, SubmitButton, TextField } from "../fields";

const t = es.auth;

export const SignupForm = () => {
  const [state, action, pending] = useActionState(signUp, {});

  if (state.confirmEmail) {
    return (
      <p role="status" className="mt-6 leading-7">
        {t.signup.confirmEmail}
      </p>
    );
  }

  return (
    <form action={action} noValidate className="mt-6 flex flex-col gap-5">
      <TextField
        label={t.email}
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state.email}
        error={state.errors?.email}
      />
      <TextField
        label={t.password}
        name="password"
        type="password"
        autoComplete="new-password"
        hint={t.errors.password}
        error={state.errors?.password}
      />
      <div>
        <label className="flex min-h-11 cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            name="age"
            defaultChecked={state.age}
            aria-invalid={Boolean(state.errors?.age)}
            aria-describedby={state.errors?.age ? "age-note" : undefined}
            className="size-6 shrink-0 accent-accent"
          />
          {t.signup.age}
        </label>
        <FieldError id="age-note" message={state.errors?.age} />
      </div>
      <FormError message={state.formError} />
      <SubmitButton disabled={pending}>{t.signup.submit}</SubmitButton>
    </form>
  );
};

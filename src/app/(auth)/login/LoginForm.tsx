"use client";

import { useActionState } from "react";
import { es } from "@/messages/es";
import { logIn } from "../actions";
import { FormError, SubmitButton, TextField } from "../fields";

const t = es.auth;

export const LoginForm = () => {
  const [state, action, pending] = useActionState(logIn, {});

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
        autoComplete="current-password"
      />
      <FormError message={state.formError} />
      <SubmitButton disabled={pending}>{t.login.submit}</SubmitButton>
    </form>
  );
};

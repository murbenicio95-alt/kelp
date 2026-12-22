import type { ComponentProps } from "react";

export const FieldError = ({ id, message }: { id: string; message?: string }) =>
  message ? (
    <p id={id} className="mt-2 text-sm text-error">
      {message}
    </p>
  ) : null;

export const TextField = ({
  label,
  name,
  error,
  hint,
  ...input
}: {
  label: string;
  name: string;
  error?: string;
  hint?: string;
} & ComponentProps<"input">) => {
  const noteId = `${name}-note`;

  return (
    <div>
      <label htmlFor={name} className="font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? noteId : undefined}
        className="mt-2 block min-h-11 w-full rounded-xl border border-muted bg-background px-4 text-foreground aria-invalid:border-error"
        {...input}
      />
      {error ? (
        <FieldError id={noteId} message={error} />
      ) : hint ? (
        <p id={noteId} className="mt-2 text-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
};

export const FormError = ({ message }: { message?: string }) => (
  <p role="alert" className="text-error empty:hidden">
    {message}
  </p>
);

export const SubmitButton = (props: ComponentProps<"button">) => (
  <button
    type="submit"
    className="primary-button min-h-12 w-full px-4 text-lg font-semibold disabled:cursor-wait disabled:opacity-70"
    {...props}
  />
);

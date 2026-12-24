"use client";

import { useActionState } from "react";
import { type FormState, sign } from "./actions";

export function SignForm({ nameMax, messageMax }: { nameMax: number; messageMax: number }) {
  const [state, action, pending] = useActionState<FormState, FormData>(sign, {});

  return (
    <form action={action}>
      <label htmlFor="name">Name</label>
      <input id="name" name="name" required maxLength={nameMax} autoComplete="name" defaultValue={state.name} />

      <label htmlFor="message">Message</label>
      <textarea id="message" name="message" required maxLength={messageMax} rows={3} defaultValue={state.message} />

      <button disabled={pending}>Sign the guestbook</button>
      <p className="error" role="alert">
        {state.error}
      </p>
    </form>
  );
}

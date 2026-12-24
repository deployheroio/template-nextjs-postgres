"use server";

import { revalidatePath } from "next/cache";
import { addEntry, MESSAGE_MAX, NAME_MAX } from "@/lib/entries";

export type FormState = { error?: string; name?: string; message?: string };

export async function sign(_previous: FormState, form: FormData): Promise<FormState> {
  const name = clean(form.get("name")).replace(/\s+/g, " ");
  const message = clean(form.get("message")).replace(/\n{3,}/g, "\n\n");

  let error: string | undefined;
  if (!name) error = "Enter your name.";
  else if (length(name) > NAME_MAX) error = `Use at most ${NAME_MAX} characters for your name.`;
  else if (!message) error = "Write a message.";
  else if (length(message) > MESSAGE_MAX) error = `Use at most ${MESSAGE_MAX} characters for your message.`;
  else if (!(await addEntry(name, message))) error = "Many people are signing right now. Try again in a minute.";

  if (error) return { error, name, message };
  revalidatePath("/");
  return {};
}

/** Text without control characters; a form sends line ends as \r\n. */
function clean(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n?/g, "\n").replace(/[^\P{Cc}\n]/gu, "").trim();
}

/** Counts characters the way Postgres does. */
function length(text: string) {
  return [...text].length;
}

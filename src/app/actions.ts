"use server";

import { createLetter, deleteLetter } from "@/lib/db";

export async function submitLetter(formData: FormData) {
  const recipient = formData.get("recipient") as string;
  const senderGender = formData.get("senderGender") as "boy" | "girl" || "boy";
  const body = formData.get("body") as string;
  const sender = formData.get("sender") as string;
  const date = formData.get("date") as string;

  if (!recipient || !body || !sender || !date) {
    throw new Error("All fields are required.");
  }

  const tokens = await createLetter(recipient, body, sender, date, senderGender);
  return tokens;
}

export async function removeLetter(ownerToken: string) {
  const success = await deleteLetter(ownerToken);
  return success;
}

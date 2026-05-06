import { createClient } from "@supabase/supabase-js";
import crypto from "crypto";
import fs from "fs";
import path from "path";

export interface Letter {
  id: string;
  view_token: string;
  owner_token: string;
  recipient: string;
  senderGender: "boy" | "girl";
  body: string;
  sender: string;
  date: string;
  created_at: string;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Initialize Supabase client if keys are present
export const supabase =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

// Local fallback for local development if Supabase isn't configured yet
const DB_FILE = path.join(process.cwd(), ".local_db.json");

function getLocalDb(): Map<string, Letter> {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, "utf-8");
      return new Map(Object.entries(JSON.parse(data)));
    }
  } catch (e) {
    console.error("Failed to read local DB:", e);
  }
  return new Map<string, Letter>();
}

function saveLocalDb(db: Map<string, Letter>) {
  try {
    const obj = Object.fromEntries(db);
    fs.writeFileSync(DB_FILE, JSON.stringify(obj, null, 2));
  } catch (e) {
    console.error("Failed to save local DB:", e);
  }
}

export async function createLetter(
  recipient: string,
  body: string,
  sender: string,
  date: string,
  senderGender: "boy" | "girl"
): Promise<{ view_token: string; owner_token: string }> {
  const view_token = crypto.randomUUID();
  const owner_token = crypto.randomUUID();

  const newLetter: Letter = {
    id: crypto.randomUUID(),
    view_token,
    owner_token,
    recipient,
    senderGender,
    body,
    sender,
    date,
    created_at: new Date().toISOString(),
  };

  if (supabase) {
    const { error } = await supabase.from("letters").insert([newLetter]);
    if (error) {
      console.error("Supabase error inserting letter:", error);
      throw new Error("Failed to save letter");
    }
  } else {
    // Save to mock DB
    const db = getLocalDb();
    db.set(newLetter.id, newLetter);
    saveLocalDb(db);
  }

  return { view_token, owner_token };
}

export async function getLetterByViewToken(
  token: string
): Promise<Letter | null> {
  if (supabase) {
    const { data, error } = await supabase
      .from("letters")
      .select("*")
      .eq("view_token", token)
      .single();
    if (error) return null;
    return data as Letter;
  } else {
    const db = getLocalDb();
    for (const letter of db.values()) {
      if (letter.view_token === token) return letter;
    }
    return null;
  }
}

export async function getLetterByOwnerToken(
  token: string
): Promise<Letter | null> {
  if (supabase) {
    const { data, error } = await supabase
      .from("letters")
      .select("*")
      .eq("owner_token", token)
      .single();
    if (error) return null;
    return data as Letter;
  } else {
    const db = getLocalDb();
    for (const letter of db.values()) {
      if (letter.owner_token === token) return letter;
    }
    return null;
  }
}

export async function deleteLetter(token: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase
      .from("letters")
      .delete()
      .eq("owner_token", token);
    return !error;
  } else {
    const db = getLocalDb();
    for (const [id, letter] of Array.from(db.entries())) {
      if (letter.owner_token === token) {
        db.delete(id);
        saveLocalDb(db);
        return true;
      }
    }
    return false;
  }
}

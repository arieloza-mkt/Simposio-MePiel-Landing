"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  STREAM_COOKIE,
  STREAM_MAX_AGE,
  createStreamToken,
  verifyStreamCredentials,
} from "@/lib/stream-auth";

export interface StreamLoginState {
  error?: string;
}

export async function loginStream(
  _prev: StreamLoginState,
  formData: FormData,
): Promise<StreamLoginState> {
  const user = String(formData.get("user") ?? "");
  const password = String(formData.get("password") ?? "");

  if (!verifyStreamCredentials(user, password)) {
    return { error: "Credenciales incorrectas. Intenta de nuevo." };
  }

  const cookieStore = await cookies();
  cookieStore.set(STREAM_COOKIE, await createStreamToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/transmision",
    maxAge: STREAM_MAX_AGE,
  });

  redirect("/transmision");
}

export async function logoutStream(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete({ name: STREAM_COOKIE, path: "/transmision" });
  redirect("/transmision");
}

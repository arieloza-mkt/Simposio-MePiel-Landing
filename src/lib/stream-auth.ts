import { hmac } from "./auth";

export const STREAM_COOKIE = "simposio_stream";

const SESSION_HOURS = 12;
const TOKEN_PREFIX = "stream:";

export const STREAM_MAX_AGE = SESSION_HOURS * 60 * 60;

export async function createStreamToken(): Promise<string> {
  const expiresAt = Date.now() + STREAM_MAX_AGE * 1000;
  const signature = await hmac(`${TOKEN_PREFIX}${expiresAt}`);
  return `${expiresAt}.${signature}`;
}

export async function isValidStreamToken(
  token: string | undefined,
): Promise<boolean> {
  if (!token) return false;
  const [expiresAt, signature] = token.split(".");
  if (!expiresAt || !signature) return false;
  if (Number(expiresAt) < Date.now()) return false;
  const expected = await hmac(`${TOKEN_PREFIX}${expiresAt}`);
  return signature === expected;
}

export function verifyStreamCredentials(
  user: string,
  password: string,
): boolean {
  const expectedUser = process.env.STREAM_USER;
  const expectedPassword = process.env.STREAM_PASSWORD;
  if (!expectedUser || !expectedPassword) {
    console.warn("[stream] STREAM_USER o STREAM_PASSWORD no configurados");
    return false;
  }
  return user === expectedUser && password === expectedPassword;
}

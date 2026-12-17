import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { StreamLoginForm } from "@/components/stream/StreamLoginForm";
import { logoutStream } from "@/app/actions/stream";
import {
  STREAM_COOKIE,
  isValidStreamToken,
} from "@/lib/stream-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Transmisión en vivo",
  robots: { index: false, follow: false },
};

const STREAM_EMBED_URL =
  process.env.STREAM_URL ??
  "https://computer-change-precise-reached.trycloudflare.com/embed/video/";

const DARK_BUTTON =
  "inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 ease-[var(--ease-out-expo)] hover:border-accent hover:text-accent";

function getStreamUrls(): { embed: string; watch: string } | null {
  try {
    const embed = new URL(STREAM_EMBED_URL);
    if (embed.protocol !== "https:") return null;
    return { embed: embed.toString(), watch: new URL("/", embed).toString() };
  } catch {
    return null;
  }
}

export default async function TransmisionPage() {
  const token = (await cookies()).get(STREAM_COOKIE)?.value;
  if (!(await isValidStreamToken(token))) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-bg px-6">
        <StreamLoginForm />
      </main>
    );
  }

  const urls = getStreamUrls();

  return (
    <main className="min-h-dvh bg-dark">
      <Section dark className="py-[clamp(48px,8vw,96px)]">
        <Container className="max-w-[1100px]">
          <div className="mx-auto mb-10 max-w-[52ch] text-center">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.08em] text-accent">
              Acceso exclusivo
            </p>
            <h1 className="font-display text-[clamp(30px,4vw,48px)] font-bold leading-[1.1] tracking-tight text-white">
              Transmisión en vivo
            </h1>
            <p className="mx-auto mt-5 max-w-[56ch] text-[19px] leading-relaxed text-white/55">
              Disfruta el Simposio Dermocosmético desde donde estés.
            </p>
          </div>

          {urls ? (
            <div className="relative aspect-video overflow-hidden rounded-[var(--radius-lg)] border border-white/8 bg-black shadow-2xl shadow-black/50">
              <iframe
                src={urls.embed}
                title="Transmisión en vivo del Simposio Dermocosmético"
                className="absolute inset-0 h-full w-full"
                allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          ) : (
            <p role="alert" className="text-center text-white/70">
              La transmisión aún no está configurada.
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {urls ? (
              <a href={urls.watch} target="_blank" rel="noopener noreferrer" className={DARK_BUTTON}>
                Abrir en otra pestaña
              </a>
            ) : null}
            <Link href="/" className={DARK_BUTTON}>
              Volver al sitio
            </Link>
            <form action={logoutStream}>
              <button type="submit" className={DARK_BUTTON}>
                Cerrar sesión
              </button>
            </form>
          </div>
        </Container>
      </Section>
    </main>
  );
}

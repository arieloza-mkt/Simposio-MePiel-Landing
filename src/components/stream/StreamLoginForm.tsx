"use client";

import { useActionState } from "react";
import { loginStream, type StreamLoginState } from "@/app/actions/stream";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/shadcn/card";
import { Button } from "@/components/shadcn/button";
import { Input } from "@/components/shadcn/input";
import { Label } from "@/components/shadcn/label";

const initialState: StreamLoginState = {};

export function StreamLoginForm() {
  const [state, formAction, pending] = useActionState(
    loginStream,
    initialState,
  );

  return (
    <form action={formAction} className="w-full max-w-sm">
      <Card>
        <CardHeader>
          <p className="mb-1 font-mono text-xs uppercase tracking-[0.08em] text-primary">
            Simposio Dermocosmético
          </p>
          <CardTitle>Transmisión en vivo</CardTitle>
          <CardDescription>
            Ingresa con las credenciales enviadas por el comité organizador.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="stream-user">Usuario</Label>
            <Input
              id="stream-user"
              name="user"
              type="text"
              required
              autoFocus
              autoComplete="username"
              aria-invalid={Boolean(state.error)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="stream-password">Contraseña</Label>
            <Input
              id="stream-password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              aria-invalid={Boolean(state.error)}
            />
          </div>

          {state.error ? (
            <p role="alert" className="text-sm text-destructive">
              {state.error}
            </p>
          ) : null}

          <Button type="submit" disabled={pending} className="w-full">
            {pending ? "Verificando…" : "Entrar"}
          </Button>
        </CardContent>
      </Card>
    </form>
  );
}

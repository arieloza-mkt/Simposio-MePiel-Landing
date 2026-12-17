This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Transmisión privada

La transmisión vive en `/transmision`. Comparte esa URL con los invitados.

Variables de entorno:

- `STREAM_USER`: usuario compartido por los viewers.
- `STREAM_PASSWORD`: contraseña compartida por los viewers.
- `STREAM_URL`: URL de embed HTTPS del reproductor. Por defecto usa el embed de Owncast de `computer-change-precise-reached.trycloudflare.com`.
- `AUTH_SECRET`: mismo secreto usado por el panel admin, para firmar la cookie.

La sesión dura 12 horas. Sin `STREAM_USER` o `STREAM_PASSWORD`, el acceso queda cerrado.

Este login protege `/transmision`, no la URL directa de Owncast. Para bloquear la URL directa, configura autenticación en Owncast o Cloudflare Access.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

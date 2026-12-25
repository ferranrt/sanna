# Sanna Benestar

Web del centre de bellesa orgànica i benestar Sanna, a Palamós.

## Desenvolupament

Cal Node `^22.23.5 || ^24.22.3 || >=26.13.1`.

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Omple `.env` amb `PAYLOAD_SECRET` i la `DATABASE_URL` de Supabase (Postgres).

El panell per publicar articles és a [http://localhost:3000/admin/](http://localhost:3000/admin/). El blog públic és a [http://localhost:3000/blog/](http://localhost:3000/blog/).

## Contingut i imatges

Els textos, preus i dades de contacte viuen a `lib/site.ts` i `lib/content.ts`.

Els articles del blog es gestionen amb Payload CMS. Les imatges es desen a `/media` en local, o a Supabase Storage si configures les variables `S3_*`.

Les fotografies del web encara no estan pujades. El web mostra marcs reservats. Desa les imatges a `public/images/` amb els noms indicats a `public/images/README.md`.
## Formulari de contacte

El formulari de `/contacta/` envia cada consulta per correu electrònic i per Telegram. Copia `.env.example` a `.env.local` i omple les claus:

- `CONTACT_EMAIL_TO` i `CONTACT_EMAIL_FROM`
- `RESEND_API_KEY`, o bé `SMTP_HOST`, `SMTP_USER` i `SMTP_PASS`
- `TELEGRAM_BOT_TOKEN` i `TELEGRAM_CHAT_ID`

Per obtenir el xat de Telegram, crea un bot amb BotFather, envia-li un missatge i consulta `https://api.telegram.org/bot<TOKEN>/getUpdates`.

La portada ja utilitza `public/images/hero-inici.jpg`. La resta de fotografies es poden desar a `public/images/` amb els noms indicats a `public/images/README.md`; mentre no hi siguin, el web mostra marcs reservats.

## Pàgines

- `/` inici
- `/tractaments/`
- `/tractaments/benestar/`
- `/tractaments/cosmetica/`
- `/tractaments/rituals-i-events/`
- `/sobre-nosaltres/`
- `/blog/`
- `/contacta/`
- `/admin/` panell de Payload
- pàgines legals

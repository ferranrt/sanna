# Sanna Benestar

Web del centre de bellesa orgànica i benestar Sanna, a Palamós.

## Desenvolupament

```bash
pnpm install
pnpm dev
```

## Contingut i imatges

Els textos, preus i dades de contacte viuen a `lib/site.ts` i `lib/content.ts`.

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
- `/contacta/`
- pàgines legals

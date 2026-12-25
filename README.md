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

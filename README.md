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
Fes servir la URI de **Connect > Session pooler**: la connexió directa `db.[PROJECT-REF].supabase.co` és IPv6 i en una xarxa IPv4 Node respon `ENOTFOUND`.
Si Payload crea taules noves a `public`, torna a executar `scripts/lock-payload-tables.sql` perquè no quedin exposades a l'API de dades.

El panell per publicar articles és a [http://localhost:3000/admin/](http://localhost:3000/admin/). El blog públic és a [http://localhost:3000/blog/](http://localhost:3000/blog/).

## Contingut i imatges

Els textos, preus i dades de contacte viuen a `src/modules/site/domain/site.ts` i `src/modules/site/domain/content.ts`.

Les rutes de les imatges del web viuen a `src/modules/site/domain/images.ts`, agrupades per secció. Les fotografies que ara no fa servir cap pàgina són a `public/images/stock/`.

## Arquitectura

`app/` és l'adaptador de Next.js. La lògica del web viu a `src/`:

- `src/modules/site`: contingut i UI del lloc
- `src/modules/blog`: articles publicats amb Payload
- `src/modules/contact`: formulari, validació i enviament
- `src/modules/branding`: directrius de marca i catàleg de UI compartida
- `src/shared`: UI i utilitats compartides

Cada component nou de `src/shared/ui` s'ha d'afegir al catàleg de `src/modules/branding/domain/shared-components.ts` i mostrar-se a `/branding/`. `pnpm check:branding` comprova que el catàleg i la carpeta coincideixen.

Payload es manté a l'arrel (`payload.config.ts`, `collections/`, `payload-types.ts`) per compatibilitat amb la CLI.

Els articles del blog es gestionen amb Payload CMS. Les imatges es desen a `/media` en local, o a Supabase Storage si configures les variables `S3_*`.

La botiga, les reserves, els pagaments i el panell `/gestio/` usen l'esquema `commerce` al mateix Postgres. Executa `pnpm setup:commerce` després de configurar `DATABASE_URL`. El pagament online necessita `STRIPE_SECRET_KEY` i `STRIPE_WEBHOOK_SECRET`. Sense Stripe, els tractaments es poden reservar amb pagament al centre.

Les fotografies actives es desen a `public/images/` i es referencien des de `src/modules/site/domain/images.ts`. Les que no s'usen ara són a `public/images/stock/`.

## Formulari de contacte

El formulari de `/contacta/` envia cada consulta per correu electrònic i per Telegram. Copia `.env.example` a `.env.local` i omple les claus:

- `CONTACT_EMAIL_TO` i `CONTACT_EMAIL_FROM`
- `RESEND_API_KEY`, o bé `SMTP_HOST`, `SMTP_USER` i `SMTP_PASS`
- `TELEGRAM_BOT_TOKEN` i `TELEGRAM_CHAT_ID`

Per obtenir el xat de Telegram, crea un bot amb BotFather, envia-li un missatge i consulta `https://api.telegram.org/bot<TOKEN>/getUpdates`.

Per canviar una fotografia, actualitza el fitxer a `public/images/` i la ruta corresponent a `src/modules/site/domain/images.ts`.

## Pàgines

- `/` inici
- `/tractaments/`
- `/tractaments/benestar/`
- `/tractaments/cosmetica/`
- `/tractaments/rituals-i-events/`
- `/sobre-nosaltres/`
- `/blog/`
- `/contacta/`
- `/botiga/` catàleg de productes, tractaments i targetes
- `/cistella/` i `/checkout/`
- `/reserva/[slug]/` reserva d'un tractament
- `/regal/` targetes regal
- `/recomanador/` qüestionari de recomanació
- `/compte/` compte opcional del client
- `/valoracio/[token]/` enllaç d'un sol ús per valorar una compra
- `/gestio/` panell del personal, fora de Payload
- `/admin/` panell de Payload
- `/branding/` directrius de marca i UI compartida
- pàgines legals

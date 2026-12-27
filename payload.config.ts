import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"
import { postgresAdapter } from "@payloadcms/db-postgres"
import { lexicalEditor } from "@payloadcms/richtext-lexical"
import { s3Storage } from "@payloadcms/storage-s3"
import { buildConfig } from "payload"
import sharp from "sharp"

import { Categories } from "./collections/Categories"
import { Media } from "./collections/Media"
import { Posts } from "./collections/Posts"
import { Users } from "./collections/Users"

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const s3Enabled = Boolean(
  process.env.S3_BUCKET &&
  process.env.S3_ACCESS_KEY_ID &&
  process.env.S3_SECRET_ACCESS_KEY &&
  process.env.S3_ENDPOINT
)

function postgresPool() {
  const connectionString = process.env.DATABASE_URL || ""
  const usesSupabase =
    connectionString.includes("supabase.co") ||
    connectionString.includes("pooler.supabase.com")

  if (!usesSupabase) {
    return { connectionString }
  }

  // node-pg treats sslmode=require as verify-full against Node's CAs.
  // Supabase uses its own root, so verification needs this certificate.
  const cleaned = connectionString
    .replace(/([?&])sslmode=[^&]*/g, "$1")
    .replace(/\?&/, "?")
    .replace(/[?&]$/, "")

  return {
    connectionString: cleaned,
    ssl: {
      rejectUnauthorized: true,
      ca: fs.readFileSync(
        path.resolve(dirname, "certs/prod-ca-2021.crt"),
        "utf8"
      ),
    },
  }
}

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: " · Sanna Benestar",
    },
  },
  collections: [Posts, Categories, Media, Users],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: postgresPool(),
    disableCreateDatabase: true,
  }),
  sharp,
  plugins: [
    s3Storage({
      enabled: s3Enabled,
      collections: {
        media: {
          disablePayloadAccessControl: true,
          generateFileURL: ({ filename: mediaFilename, prefix }) => {
            const publicBase = process.env.S3_PUBLIC_URL?.replace(/\/$/, "")
            const key = prefix ? `${prefix}/${mediaFilename}` : mediaFilename
            if (publicBase) {
              return `${publicBase}/${key}`
            }
            return `/api/media/file/${encodeURIComponent(mediaFilename)}`
          },
        },
      },
      bucket: process.env.S3_BUCKET || "",
      config: {
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || "",
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || "",
        },
        region: process.env.S3_REGION || "eu-west-1",
        endpoint: process.env.S3_ENDPOINT,
        forcePathStyle: true,
      },
    }),
  ],
})

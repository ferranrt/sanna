import type { NextConfig } from "next"
import { withPayload } from "@payloadcms/next/withPayload"

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/tractaments/bellesa",
        destination: "/tractaments/cosmetica/",
        permanent: true,
      },
      {
        source: "/tractaments/bellesa/",
        destination: "/tractaments/cosmetica/",
        permanent: true,
      },
    ]
  },
}

export default withPayload(nextConfig)

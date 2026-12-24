import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  trailingSlash: true,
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

export default nextConfig

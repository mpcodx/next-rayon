import path from "node:path"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,

  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    formats: ["image/avif", "image/webp"],
    localPatterns: [
      {
        pathname: "/**",
      },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.freepik.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
    minimumCacheTTL: 31536000,
  },

  output: "standalone",

  async redirects() {
    const legacyLocationSlugs = [
      "web-development-usa",
      "web-development-uae",
      "web-development-australia",
      "web-development-uk",
      "web-development-canada",
      "web-development-singapore",
      "web-development-germany",
      "web-development-mohali",
      "web-development-chandigarh",
      "web-development-hanumangarh",
      "web-development-sri-ganganagar",
      "web-development-panchkula",
      "web-development-delhi",
      "web-development-mumbai",
      "web-development-bangalore",
      "web-development-worldwide",
    ]

    return legacyLocationSlugs.map((slug) => ({
      source: `/${slug}`,
      destination: "/software-development-company",
      permanent: true,
    }))
  },

  turbopack: {
    root: __dirname,
  },
}

export default nextConfig

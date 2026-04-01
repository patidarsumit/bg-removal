/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ["@imgly/background-removal-node"],
  },
}
module.exports = nextConfig

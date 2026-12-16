/** @type {import('next').NextConfig} */
const nextConfig = {
  // Sin AGENTS.md: las instrucciones del proyecto viven en CLAUDE.md
  agentRules: false,
  experimental: { agentUpgrade: false },
  serverExternalPackages: ["pdf-parse"],
  async redirects() {
    return [{ source: "/precios", destination: "/#precios", permanent: true }]
  },
}

export default nextConfig

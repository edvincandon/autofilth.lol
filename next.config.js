/** @type {import('next').NextConfig} */
const nextConfig = {
  /* `next dev` would write an `AGENTS.md` at the root */
  agentRules: false,
  experimental: { agentUpgrade: false },
};

module.exports = nextConfig;

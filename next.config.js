/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep production deployments honest: type and lint errors should fail the
  // build instead of being silently ignored.
  eslint: {
    ignoreDuringBuilds: false,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
};

module.exports = nextConfig;

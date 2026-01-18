// @ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // Transpile the BDD editor package
  transpilePackages: ['@bdd-book/bdd-editor'],
};

export default nextConfig;

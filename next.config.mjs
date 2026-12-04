/** @type {import('next').NextConfig} */
// Static export for GitHub Pages. If the repo is not named <user>.github.io,
// set NEXT_PUBLIC_BASE_PATH to "/<repo-name>".
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true
};
export default nextConfig;

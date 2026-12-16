/** @type {import('next').NextConfig} */

// When built by the GitHub Pages workflow, the site lives under /<repo-name>,
// e.g. https://shafinahmedbd967-art.github.io/PawSphere. Locally it stays at "/".
const basePath = process.env.PAGES_BASE_PATH || '';

const nextConfig = {
  output: 'export',        // build a fully static site into ./out (works on GitHub Pages)
  trailingSlash: true,     // /map -> /map/index.html, so page refreshes work on Pages
  basePath,
  assetPrefix: basePath || undefined,
  images: {
    unoptimized: true,     // no image server on GitHub Pages
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'api.dicebear.com' },
    ],
  },
};

export default nextConfig;

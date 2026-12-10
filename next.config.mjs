/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static site: `npm run build` writes plain HTML/CSS/JS to the `out/` folder.
  // Upload that folder to any web server – no Node.js server, API or database needed.
  output: 'export',
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;

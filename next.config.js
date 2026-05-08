/** @type {import('next').NextConfig} */
const nextConfig = {
  // Vercel serverless function timeout
  serverless: {
    timeout: 30,
  },
};

module.exports = nextConfig;

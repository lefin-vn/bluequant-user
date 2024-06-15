const withNextIntl = require('next-intl/plugin')();

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  reactStrictMode: false,
  server: {
    port: process.env.PORT || 3000, // Default port is 3000; you can change it here
  },
  // Other Next.js configuration ...
};
module.exports = withNextIntl(nextConfig);

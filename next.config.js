const withNextIntl = require('next-intl/plugin')();

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  reactStrictMode: false,
  // Other Next.js configuration ...
};
module.exports = withNextIntl(nextConfig);

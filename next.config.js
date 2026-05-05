/** @type {import('next').NextConfig} */
const envAllowedOrigins = (process.env.NEXT_ALLOWED_DEV_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const nextConfig = {
  allowedDevOrigins: [...new Set(["localhost", "127.0.0.1", "192.168.1.205", ...envAllowedOrigins])],
};

module.exports = nextConfig;

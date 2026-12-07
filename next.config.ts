import type { NextConfig } from 'next';

// Security headers on every page (Calque's checks: no Content-Security-Policy, no clickjacking protection)
const headers = [
  { key: 'Content-Security-Policy', value: "default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; font-src 'self' data:; connect-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self'" },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const config: NextConfig = {
  async headers() {
    return [{ source: '/:path*', headers }];
  },
  async redirects() {
    return [];
  },
};
export default config;

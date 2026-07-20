/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // --- Security checklist item: baseline HTTP security headers ---
  // These apply to every route in the app. Documented in docs/SECURITY_CHECKLIST.md
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // Prevents the site from being embedded in a hostile iframe (clickjacking).
          { key: 'X-Frame-Options', value: 'DENY' },
          // Stops browsers from MIME-sniffing a response away from its declared type.
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Limits how much referrer info leaks to other origins.
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Restricts powerful browser features by default.
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
}

module.exports = nextConfig

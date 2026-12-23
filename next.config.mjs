/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/audit",
        destination: "/teardown",
        statusCode: 301,
      },
      {
        source: "/estimate",
        destination: "/contact",
        statusCode: 301,
      },
      {
        source: "/brand-portal",
        destination: "/work",
        statusCode: 301,
      },
      // Permanent 301 redirects flushing legacy AI name-generator routes into the Digital Studio
      {
        source: "/generate",
        destination: "/services",
        statusCode: 301,
      },
      {
        source: "/generator",
        destination: "/services",
        statusCode: 301,
      },
      {
        source: "/names",
        destination: "/services/brand-and-ui-design",
        statusCode: 301,
      },
      {
        source: "/pricing",
        destination: "/#services",
        statusCode: 301,
      },
      {
        source: "/dashboard",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/login",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/signup",
        destination: "/contact",
        statusCode: 301,
      },
      {
        source: "/brand/:path*",
        destination: "/work",
        statusCode: 301,
      },
      {
        source: "/brands/:path*",
        destination: "/work",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;

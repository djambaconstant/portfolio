import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/** En-têtes de sécurité (section 10), dont une Content-Security-Policy. */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://challenges.cloudflare.com https://cloud.umami.is`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://cloud.umami.is https://gateway.umami.is https://api-gateway.umami.dev https://api.github.com",
  "frame-src https://challenges.cloudflare.com https://app.powerbi.com https://*.streamlit.app https://cal.com https://calendly.com https://djambaconstant.github.io",
  "media-src 'self' https:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  serverExternalPackages: ["@react-pdf/renderer"],
  // pdfkit charge ses polices standard dynamiquement : on force leur inclusion dans la fonction Vercel.
  outputFileTracingIncludes: { "/api/cv": ["./node_modules/pdfkit/js/standard-fonts/**/*"] },
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  async headers() {
    return [
      // L'admin Keystatic a besoin d'une politique plus souple.
      { source: "/((?!keystatic|api/keystatic).*)", headers: securityHeaders },
    ];
  },
};

export default nextConfig;

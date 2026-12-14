import type { NextConfig } from "next";

// Sitio 100% estático: `next build` genera ./out y nginx lo sirve.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  // 404 con el diseño del sitio aunque el layout raíz viva en app/[lang]
  experimental: { globalNotFound: true },
};

export default nextConfig;

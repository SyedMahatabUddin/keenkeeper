/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/keenkeeper",
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
        pathname: "/**",
      },
    ],
  },
};




export default nextConfig;

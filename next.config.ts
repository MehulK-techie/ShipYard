const isProd = process.env.NODE_ENV === "production";

const nextConfig = {
  output: "export",
  basePath: isProd ? "/ShipYard" : "",
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
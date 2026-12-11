import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // webpack 配置（因为路径含中文字符，Turbopack 会崩溃）
  webpack: (config) => config,
};

export default nextConfig;

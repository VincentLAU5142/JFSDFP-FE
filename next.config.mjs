const publicAssetUrl = process.env.NEXT_PUBLIC_S3_PUBLIC_URL;

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: publicAssetUrl
      ? [
          {
            protocol: "https",
            hostname: new URL(publicAssetUrl).hostname,
            pathname: "/**",
          },
        ]
      : [],
  },
};

export default nextConfig;

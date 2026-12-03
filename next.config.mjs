/** @type {import('next').NextConfig} */
const nextConfig = {
  // Image qualities the site uses: 75 = default, 90 = the sharper photos in the WhatsApp-deals phone mockup.
  // (Next.js 16 requires every quality used by <Image> to be listed here.)
  images: { qualities: [75, 90] },
};
export default nextConfig;

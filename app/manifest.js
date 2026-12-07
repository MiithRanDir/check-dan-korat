// Next Metadata API — เสิร์ฟ /manifest.webmanifest อัตโนมัติ
export default function manifest() {
  return {
    name: "มีด่านบอกด้วย — นครราชสีมา",
    short_name: "มีด่าน",
    description: "รายงานด่านตรวจจังหวัดนครราชสีมาแบบเรียลไทม์",
    start_url: "/",
    display: "standalone",
    background_color: "#0f1115",
    theme_color: "#0f1115",
    lang: "th",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  // الأدمن شغال تحت /admin (لازم يكون هنا على المستوى الأعلى مش جوه build)
  base: "/admin/",
  build: {
    outDir: "../server/public",
    assetsDir: "admin-assets", // ملفات الأدمن كلها في فولدر واحد جوه public
  },
  plugins: [react(), tailwindcss()],
});

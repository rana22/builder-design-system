import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@acme/ui": path.resolve(__dirname, "../../packages/ui/src") } },
  server: {
    host: "127.0.0.1",   // force IPv4 to avoid ::1 issues
    port: 5179,
    strictPort: false,    // fail if taken instead of auto-switching
  },
});
import path from "path";
import { defineConfig } from "vite";
// import { cloudflare } from "@cloudflare/vite-plugin";
// import { mochaPlugins } from "@getmocha/vite-plugins";

export default defineConfig({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  plugins: [
    // ...mochaPlugins(process.env as any),
    // cloudflare({
    //   auxiliaryWorkers: [{ configPath: "/mocha/emails-service/wrangler.json" }],
    // }),
  ],
  server: {
    allowedHosts: true,
  },
  build: {
    chunkSizeWarningLimit: 5000,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        about: path.resolve(__dirname, "about.html"),
        services: path.resolve(__dirname, "services.html"),
        contact: path.resolve(__dirname, "contact.html"),
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});

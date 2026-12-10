import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Vercel sets this variable during deployment.
const isVercel = Boolean(process.env.VERCEL);

export default defineConfig({
  ...(isVercel ? { nitro: { preset: "vercel" } } : {}),

  tanstackStart: {
    server: { entry: "server" },
  },
});


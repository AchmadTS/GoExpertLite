import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    server: {
        proxy: {
            "/api": {
                target: "https://go-expert-lite-93el5qxuc-achmad-tirto-sudiros-projects.vercel.app",
                changeOrigin: true,
                secure: false,
            },
        },
    },
});

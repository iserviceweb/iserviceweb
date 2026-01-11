import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "tailwindcss";

// https://vitejs.dev/config/
// export default defineConfig({
//   plugins: [react(), tailwindcss()],
// });


export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // This ensures your assets are cleared and rebuilt correctly
    emptyOutDir: true,
    rollupOptions: {
      output: {
        // Optional: Manual chunks can help with those large heroicon sizes
        manualChunks: {
          vendor: ["react", "react-dom", "react-router-dom"],
          ui: ["@headlessui/react", "@heroicons/react"],
        },
      },
    },
  },
});
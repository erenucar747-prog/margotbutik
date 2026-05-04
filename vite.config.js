import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  // GitHub Pages serves the site under https://<user>.github.io/margotbutik/
  // so all absolute asset URLs need this prefix. Vite rewrites
  // /styles.css → /margotbutik/styles.css automatically when base is set.
  base: "/margotbutik/",
  build: {
    target: "es2020",
    cssCodeSplit: false,
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        hakkimizda: resolve(root, "hakkimizda.html"),
        urunler: resolve(root, "urunler.html"),
        iletisim: resolve(root, "iletisim.html"),
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});

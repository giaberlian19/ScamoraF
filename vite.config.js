import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        products: resolve(__dirname, "pages/products.html"),
        detail: resolve(__dirname, "pages/detail.html"),
        search: resolve(__dirname, "pages/search.html"),
        seller: resolve(__dirname, "pages/seller.html"),
        about: resolve(__dirname, "pages/about.html"),
        blog: resolve(__dirname, "pages/blog.html"),
        checkout: resolve(__dirname, "pages/checkout.html")
      }
    }
  }
});

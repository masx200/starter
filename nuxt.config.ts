// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  css: ["element-plus/dist/index.css"],
  plugins: ["~~/plugins/element-plus.ts"],
  modules: [
    '@element-plus/nuxt'
  ],
  build: {
    transpile: ["element-plus"],
  },
  devServer: {
    port: 5173
  }
});

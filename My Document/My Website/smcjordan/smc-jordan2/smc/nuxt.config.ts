// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  srcDir: 'src/',
  modules: ["@nuxtjs/i18n", "@vueuse/nuxt", "@nuxt/ui"],
  i18n: {
    locales: [
      {
        code: "en",
        name: "English",
        dir: 'ltr',
        file: "en.json"
      },
      {
        code: "ar",
        name: "العربية",
        dir: 'rtl',
        file: "ar.json"
      }
    ],
    strategy: 'no_prefix',
    detectBrowserLanguage: false,
    vueI18n: './i18n.config.ts',
    langDir: 'locales',
    defaultLocale: "en",
  }
})
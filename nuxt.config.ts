// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    // @nuxtjs/i18n setup for multi-language support (optional - uncomment to enable)
    // '@nuxtjs/i18n',
  ],

  css: ['vuetify/styles'],

  build: {
    transpile: ['vuetify'],
  },

  vite: {
    define: {
      'process.env.DEBUG': false,
    },
  },

  // Uncomment and configure when ready to use i18n
  // i18n: {
  //   locales: [
  //     {
  //       code: 'en',
  //       iso: 'en-US',
  //       name: 'English',
  //       file: 'en.json'
  //     },
  //     {
  //       code: 'es',
  //       iso: 'es-ES',
  //       name: 'Español',
  //       file: 'es.json'
  //     }
  //   ],
  //   defaultLocale: 'en',
  //   langDir: 'locales/',
  //   strategy: 'prefix_except_default'
  // }
})

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  devtools: { enabled: false },

  modules: ['@nuxtjs/i18n'],

  i18n: {
    locales: [
      { code: 'en', name: 'English', file: 'en.json' },
      { code: 'es', name: 'Spanish', file: 'es.json' },
      { code: 'ar', name: 'العربية', file: 'ar.json' },
      { code: 'ur', name: 'اردو', file: 'ur.json' }
    ],
    defaultLocale: 'es',
    strategy: 'prefix_except_default',
    lazy: true,
    langDir: 'i18n/locales/' // <-- this is correct if folder is at project root
},
  css: ['vuetify/styles'],

  build: {
    transpile: ['vuetify']
  }
})

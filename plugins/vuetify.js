import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/js'

export default defineNuxtPlugin(nuxtApp => {
  const vuetify = createVuetify({
    components,
    directives,
    theme: {
      defaultTheme: 'light',
      themes: {
        light: {
          colors: {
            primary: '#1976D2',
            secondary: '#424242',
            accent: '#82B1FF',
            error: '#FF5252',
            warning: '#FFC107',
            info: '#2196F3',
            success: '#4CAF50',
            background: '#FAFAFA',
          }
        }
      }
    }
  })

  nuxtApp.vueApp.use(vuetify)
})

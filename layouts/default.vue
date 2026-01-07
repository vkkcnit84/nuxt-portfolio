<template>
  <v-app>
    <!-- Animated Gradient Header Navigation -->
    <v-app-bar
      height="90"
      flat
      class="animated-header px-6"
      style="background: linear-gradient(90deg, #1976D2 0%, #764ba2 100%);"
    >
      <v-avatar size="48" class="mr-4" color="white">
        <v-icon size="36" color="primary">mdi-rocket-launch</v-icon>
      </v-avatar>
      <v-app-bar-title class="font-weight-bold text-h5">Vinay Kumar Singh</v-app-bar-title>
      <v-spacer />
      <v-btn to="/" variant="text" class="text-white text-h6 mx-2">{{ $t('nav.home') }}</v-btn>
      <v-btn to="/about" variant="text" class="text-white text-h6 mx-2">{{ $t('nav.about') }}</v-btn>
      <v-btn to="/services" variant="text" class="text-white text-h6 mx-2">{{ $t('nav.services') }}</v-btn>
      <v-btn to="/contact" variant="text" class="text-white text-h6 mx-2">{{ $t('nav.contact') }}</v-btn>

      <!-- Language switcher -->
      <v-select
        v-model="selectedLocale"
        :items="availableLocales"
        item-title="label"
        item-value="code"
        variant="outlined"
        density="compact"
        class="ml-4"
        style="max-width: 160px"
      ></v-select>
    </v-app-bar>

    <!-- Main Content -->
    <v-main>
      <slot />
    </v-main>

    <!-- Footer -->
    <v-footer class="bg-secondary text-white pa-6">
      <v-container>
        <v-row>
          <v-col cols="12" class="text-center">
            <p>&copy; 2025 Vinay Kumar Singh. All rights reserved.</p>
          </v-col>
        </v-row>
      </v-container>
    </v-footer>
  </v-app>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()

const availableLocales = [
  { code: 'en', label: 'English', dir: 'ltr' },
  { code: 'es', label: 'Español', dir: 'ltr' },
  { code: 'ar', label: 'العربية', dir: 'rtl' },
  { code: 'ur', label: 'اردو', dir: 'rtl' }
]

const selectedLocale = ref(locale.value || 'en')

// when selectedLocale changes set i18n locale and persist
watch(selectedLocale, (val) => {
  if (!val) return
  locale.value = val
  try {
    if (process.client) {
      localStorage.setItem('nuxt_locale', val)
      const dir = availableLocales.find(l => l.code === val)?.dir || 'ltr'
      document.documentElement.setAttribute('dir', dir)
    }
  } catch (e) {
    // ignore
  }
})

onMounted(() => {
  if (process.client) {
    const saved = localStorage.getItem('nuxt_locale')
    if (saved && saved !== selectedLocale.value) {
      selectedLocale.value = saved
      locale.value = saved
    }
    const dir = availableLocales.find(l => l.code === selectedLocale.value)?.dir || 'ltr'
    document.documentElement.setAttribute('dir', dir)
  }
})
</script>

<style scoped>
.animated-header {
  animation: gradientBG 8s ease-in-out infinite alternate;
}
@keyframes gradientBG {
  0% {
    background-position: 0% 50%;
  }
  100% {
    background-position: 100% 50%;
  }
}
</style>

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
      <v-btn to="/" variant="text" class="text-white text-h6 mx-2">Home</v-btn>
      <v-btn to="/about" variant="text" class="text-white text-h6 mx-2">About</v-btn>
      <v-btn to="/services" variant="text" class="text-white text-h6 mx-2">Services</v-btn>
      <v-btn to="/contact" variant="text" class="text-white text-h6 mx-2">Contact</v-btn>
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

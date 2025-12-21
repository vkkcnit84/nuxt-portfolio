
<template>
  <v-container class="fill-height d-flex align-center justify-center pa-0" fluid>
    <v-row class="ma-0 pa-0" align="center" justify="center">
      <v-col cols="12" md="8" lg="6" class="text-center">
        <v-sheet elevation="8" rounded="xl" class="pa-10" color="white">
          <v-avatar size="100" class="mb-6" color="primary">
            <v-icon size="60">mdi-account-circle</v-icon>
          </v-avatar>
          <h1 class="display-2 font-weight-bold mb-2" style="color: #1976D2;">Welcome to My Portfolio</h1>
          <p class="text-h6 mb-6" style="color: #424242;">Professional web development and design services</p>
          <v-btn color="primary" size="large" to="/contact" class="mt-2" elevation="2">
            Get Started
            <v-icon end>mdi-arrow-right</v-icon>
          </v-btn>
        </v-sheet>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
</script>

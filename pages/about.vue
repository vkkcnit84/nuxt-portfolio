
<template>
  <v-container class="pa-0" fluid>
    <!-- Hero -->
    <v-row class="bg-primary text-white py-12" align="center" justify="center">
      <v-col cols="12" md="8" class="text-center">
        <v-avatar size="100" class="mb-4" color="white">
          <v-icon size="60" color="primary">mdi-account-badge</v-icon>
        </v-avatar>
        <!-- <h1 class="display-1 font-weight-bold mb-2">About Me</h1> -->
        <h1 class="display-1 font-weight-bold mb-2">{{ t('about.title') }}</h1>

        <p class="text-h6 mb-0">{{ t('about.subtitle') }}</p>
      </v-col>
    </v-row>
    <!-- Card & Timeline -->
    <v-row class="justify-center mt-n10">
      <v-col cols="12" md="8">
        <v-card elevation="8" rounded="xl" class="pa-8">
          <h2 class="mb-4" style="color: #1976D2;">{{ t('about.welcome') }}</h2>
          <p class="mb-6 text-body-1">
            {{ t('about.description') }}
          </p>
          <h3 class="mb-4" style="color: #1976D2;">{{ t('about.skills') }}</h3>
          <v-row>
            <v-col cols="12" md="4">
              <v-card class="pa-4 mb-4" color="#f5f5f5" flat>
                <h4 class="mb-2" style="color: #1976D2;">{{ t('about.frontend') }}</h4>
                <v-progress-linear model-value="90" color="primary" height="8" class="mb-2" rounded></v-progress-linear>
                <div class="text-caption mb-1">Vue.js • React • Angular • TypeScript</div>
              </v-card>
            </v-col>
            <v-col cols="12" md="4">
              <v-card class="pa-4 mb-4" color="#f5f5f5" flat>
                <h4 class="mb-2" style="color: #1976D2;">Backend</h4>
                <v-progress-linear model-value="80" color="primary" height="8" class="mb-2" rounded></v-progress-linear>
                <div class="text-caption mb-1">Node.js • Express • PostgreSQL • MongoDB</div>
              </v-card>
            </v-col>
            <v-col cols="12" md="4">
              <v-card class="pa-4 mb-4" color="#f5f5f5" flat>
                <h4 class="mb-2" style="color: #1976D2;">Design</h4>
                <v-progress-linear model-value="85" color="primary" height="8" class="mb-2" rounded></v-progress-linear>
                <div class="text-caption mb-1">Figma • UI/UX • Responsive Design • CSS</div>
              </v-card>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
const { t } = useI18n();
</script>

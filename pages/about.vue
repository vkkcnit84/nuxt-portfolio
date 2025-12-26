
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

        <p class="text-h6 mb-0">Passionate Developer & Designer</p>
      </v-col>
    </v-row>
    <v-row>
      <h1 class="display-1 font-weight-bold mb-2">
        {{ t('about.title') }}
      </h1>

      <p class="text-h6 mb-0">
        {{ t('about.subtitle') }}
      </p>
    </v-row>

    <!-- Card & Timeline -->
    <v-row class="justify-center mt-n10">
      <v-col cols="12" md="8">
        <v-card elevation="8" rounded="xl" class="pa-8">
          <h2 class="mb-4" style="color: #1976D2;">Welcome to My Story</h2>
          <p class="mb-6 text-body-1">
            I'm a passionate web developer and designer with over 5 years of experience in creating beautiful, functional, and responsive web applications. My journey in tech started with a curiosity about how websites work, and it has evolved into a fulfilling career.
          </p>
          <h3 class="mb-4" style="color: #1976D2;">My Skills</h3>
          <v-row>
            <v-col cols="12" md="4">
              <v-card class="pa-4 mb-4" color="#f5f5f5" flat>
                <h4 class="mb-2" style="color: #1976D2;">Frontend</h4>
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
const { t } = useI18n()
</script>

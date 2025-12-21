# Nuxt 4 Portfolio with Vuetify 3

A modern, fully-featured portfolio website built with Nuxt 4 and Vuetify 3. This project includes responsive design, multi-language support, and a complete set of pages for showcasing your work and services.

## 🎨 Features

- **Responsive Design**: Fully responsive layout that works seamlessly on all devices
- **Vuetify 3 Components**: Beautiful Material Design components for modern UI
- **Multiple Pages**: Home, About, Services, and Contact pages
- **Contact Form**: Fully functional form with validation
- **Multi-Language Support**: i18n setup for English and Spanish (placeholder)
- **Modern Tech Stack**: Built with Vue 3, TypeScript, and Nuxt 4
- **Beautiful Animations**: Smooth transitions and hover effects
- **Service Cards**: Showcase your services with detailed cards
- **Pricing Plans**: Display pricing information for different service tiers
- **Social Links**: Integration-ready social media links

## 📁 Project Structure

```
nuxt-portfolio/
├── app.vue                 # Root component with layout
├── nuxt.config.ts         # Nuxt configuration with Vuetify setup
├── layouts/
│   └── default.vue        # Default layout with header and footer
├── pages/
│   ├── index.vue          # Home page
│   ├── about.vue          # About page
│   ├── services.vue       # Services page
│   └── contact.vue        # Contact page
├── plugins/
│   └── vuetify.js         # Vuetify plugin configuration
├── locales/
│   ├── en.json           # English translations
│   └── es.json           # Spanish translations
├── public/
│   └── robots.txt         # SEO robots file
└── package.json           # Project dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or higher
- npm or yarn package manager

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Install additional packages** (if not already installed):
   ```bash
   npm install vuetify@next
   npm install @nuxtjs/i18n
   npm install @mdi/js
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## 📄 Configuration Details

### Nuxt Config (`nuxt.config.ts`)

The Nuxt configuration includes:
- Vuetify CSS imports and transpilation
- i18n module setup with English and Spanish locales
- Development tools enabled
- Vite optimization settings

### Vuetify Plugin (`plugins/vuetify.js`)

The Vuetify plugin is configured with:
- All Vuetify components and directives
- Custom theme with primary color (#1976D2)
- Light theme as default
- Full Material Design color palette

## 🌍 Page Details

### Home Page (`pages/index.vue`)
- Hero section with call-to-action
- Featured services preview with 3 service cards
- Hover effects on cards
- CTA section encouraging contact

### About Page (`pages/about.vue`)
- Profile image section
- Personal bio and background
- Skills cards (Frontend, Backend, Design, Tools)
- Responsive layout

### Services Page (`pages/services.vue`)
- 3 detailed service descriptions
- Service cards with features
- Pricing plans (Starter, Professional, Enterprise)
- Call-to-action buttons for each service

### Contact Page (`pages/contact.vue`)
- Contact form with validation
  - Name field
  - Email field
  - Subject field
  - Message textarea
- Form submission handling
- Contact information section
- Social media links

## 🎯 Responsive Grid System

All pages utilize Vuetify's responsive grid system:
- **12 columns** for desktop layouts
- **6 columns** for tablets (md breakpoint)
- **1 column** for mobile devices (sm breakpoint)

Breakpoints:
- `xs`: < 600px (mobile phones)
- `sm`: 600px - 960px (tablets)
- `md`: 960px - 1264px (small laptops)
- `lg`: 1264px - 1904px (desktops)
- `xl`: >= 1904px (large screens)

## 🎨 Colors

The default color scheme includes:
- **Primary**: #1976D2 (Blue)
- **Secondary**: #424242 (Dark Gray)
- **Accent**: #82B1FF (Light Blue)
- **Error**: #FF5252 (Red)
- **Warning**: #FFC107 (Amber)
- **Info**: #2196F3 (Blue)
- **Success**: #4CAF50 (Green)

## 🌐 Multi-Language Support

The project includes i18n configuration for:
- **English** (en) - Default locale
- **Spanish** (es) - Alternate locale

Locale files are stored in `locales/` directory as JSON files.

### Using Translations

Translations are set up as placeholders. To use them in components:
```vue
<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<template>
  <p>{{ t('home.title') }}</p>
</template>
```

## 📝 Form Validation

The contact form includes validation for:
- **Required fields**: All fields must be filled
- **Email format**: Must be a valid email address
- **Minimum length**: Message must be at least 10 characters

## 🔧 Customization

### Changing Colors

Edit `plugins/vuetify.js` to modify the theme colors:
```javascript
theme: {
  defaultTheme: 'light',
  themes: {
    light: {
      colors: {
        primary: '#YOUR_COLOR',
        // ... other colors
      }
    }
  }
}
```

### Adding New Pages

1. Create a new file in `pages/` directory (e.g., `pages/blog.vue`)
2. Add navigation link in `layouts/default.vue`
3. The page will be automatically available at the route (e.g., `/blog`)

### Adding Navigation Links

Update the navigation in `layouts/default.vue`:
```vue
<v-btn to="/your-page" variant="text" class="mx-2">Your Page</v-btn>
```

## 📱 Mobile Optimization

- Responsive images with `v-img` component
- Mobile-first design approach
- Touch-friendly button sizes
- Optimized grid breakpoints for all screen sizes

## 🚀 Deployment

The project can be deployed to various platforms:

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the `.output` directory
```

### Traditional Server
```bash
npm run build
npm run preview
# Deploy the `.output/public` directory
```

## 📦 Dependencies

Main dependencies:
- `nuxt`: ^4.0.0 - Framework
- `vue`: ^3.3.0 - UI library
- `vuetify`: ^3.0.0 - Material Design components
- `@nuxtjs/i18n`: Multi-language support
- `typescript`: Type safety
- `@mdi/js`: Material Design Icons

## 🤝 Contributing

Feel free to fork this project and customize it for your needs.

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For issues, questions, or suggestions, please open an issue in the project repository.

---

**Built with ❤️ using Nuxt 4 and Vuetify 3**

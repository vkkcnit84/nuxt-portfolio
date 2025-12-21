<template>
  <div>
    <!-- Header -->
    <section style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 40px 20px; text-align: center;">
      <h1 style="font-size: 40px; margin: 0 0 10px 0;">Contact Us</h1>
      <p style="font-size: 18px; margin: 0;">Get in Touch - We'd Love to Hear From You</p>
    </section>

    <!-- Contact Content -->
    <section style="padding: 60px 20px; max-width: 1200px; margin: 0 auto;">
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start;">
        <!-- Contact Form -->
        <div>
          <h2 style="font-size: 28px; color: #333; margin-bottom: 30px;">Send Us a Message</h2>
          <form @submit.prevent="handleSubmit" style="display: flex; flex-direction: column; gap: 20px;">
            <input 
              v-model="formData.name" 
              type="text" 
              placeholder="Your Full Name"
              style="padding: 12px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px;"
              required
            />
            <input 
              v-model="formData.email" 
              type="email" 
              placeholder="your@email.com"
              style="padding: 12px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px;"
              required
            />
            <input 
              v-model="formData.subject" 
              type="text" 
              placeholder="Subject"
              style="padding: 12px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px;"
              required
            />
            <textarea 
              v-model="formData.message" 
              placeholder="Your message..."
              style="padding: 12px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px; min-height: 150px; resize: vertical;"
              required
            ></textarea>
            <button 
              type="submit"
              style="padding: 12px 30px; background: #1976D2; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 16px; font-weight: bold;"
            >
              Send Message
            </button>
          </form>
          <p v-if="successMsg" style="color: green; margin-top: 20px;">{{ successMsg }}</p>
        </div>

        <!-- Contact Info -->
        <div>
          <h2 style="font-size: 28px; color: #333; margin-bottom: 30px;">Contact Information</h2>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h4 style="color: #1976D2; margin-top: 0;">Email</h4>
            <p><a href="mailto:info@myportfolio.com" style="color: #1976D2; text-decoration: none;">info@myportfolio.com</a></p>
          </div>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h4 style="color: #1976D2; margin-top: 0;">Phone</h4>
            <p><a href="tel:+1234567890" style="color: #1976D2; text-decoration: none;">+1 (234) 567-890</a></p>
          </div>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px;">
            <h4 style="color: #1976D2; margin-top: 0;">Location</h4>
            <p>New York, NY 10001<br/>United States</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const formData = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const successMsg = ref('')

const handleSubmit = () => {
  console.log('Form submitted:', formData.value)
  successMsg.value = 'Thank you! Your message has been sent.'
  formData.value = { name: '', email: '', subject: '', message: '' }
  
  setTimeout(() => {
    successMsg.value = ''
  }, 3000)
}
</script>

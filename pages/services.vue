<template>
  <div>
    <!-- Header -->
    <section style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 40px 20px; text-align: center;">
      <h1 style="font-size: 40px; margin: 0 0 10px 0;">Our Services</h1>
      <p style="font-size: 18px; margin: 0;">Comprehensive Solutions for Your Digital Needs</p>
    </section>

    <!-- Services -->
    <section style="padding: 60px 20px; max-width: 1200px; margin: 0 auto;">
      <div style="margin-bottom: 60px;">
        <h2 style="font-size: 28px; color: #333; margin-bottom: 15px;">Web Development</h2>
        <p style="font-size: 16px; color: #666; line-height: 1.6; margin-bottom: 20px;">
          I create modern, responsive web applications that not only look great but perform exceptionally well. Using the latest technologies and best practices, I build scalable solutions that meet your business needs.
        </p>
        <h4 style="color: #1976D2; margin: 20px 0 10px 0;">What's Included:</h4>
        <ul style="color: #666; line-height: 1.8;">
          <li>Custom Vue.js / React applications</li>
          <li>Responsive design for all devices</li>
          <li>API integration and data management</li>
          <li>Performance optimization</li>
        </ul>
      </div>

      <div style="margin-bottom: 60px;">
        <h2 style="font-size: 28px; color: #333; margin-bottom: 15px;">UI/UX Design</h2>
        <p style="font-size: 16px; color: #666; line-height: 1.6; margin-bottom: 20px;">
          Beautiful design combined with intuitive user experience. I craft interfaces that users love to interact with, ensuring every element serves a purpose and enhances the overall user journey.
        </p>
        <h4 style="color: #1976D2; margin: 20px 0 10px 0;">What's Included:</h4>
        <ul style="color: #666; line-height: 1.8;">
          <li>User research and personas</li>
          <li>Wireframing and prototyping</li>
          <li>Visual design and branding</li>
          <li>User testing and feedback</li>
        </ul>
      </div>

      <div style="margin-bottom: 60px;">
        <h2 style="font-size: 28px; color: #333; margin-bottom: 15px;">Deployment & Support</h2>
        <p style="font-size: 16px; color: #666; line-height: 1.6; margin-bottom: 20px;">
          Get your application live and keep it running smoothly. I provide comprehensive deployment services, ongoing maintenance, and technical support to ensure your digital assets perform at their best.
        </p>
        <h4 style="color: #1976D2; margin: 20px 0 10px 0;">What's Included:</h4>
        <ul style="color: #666; line-height: 1.8;">
          <li>Server setup and configuration</li>
          <li>CI/CD pipeline setup</li>
          <li>Monitoring and analytics</li>
          <li>24/7 technical support</li>
        </ul>
      </div>

      <!-- Pricing -->
      <h2 style="font-size: 32px; color: #333; margin: 60px 0 30px 0; text-align: center;">Flexible Pricing Plans</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 30px;">
        <!-- Plan 1 -->
        <div style="background: #f5f5f5; padding: 30px; border-radius: 8px; border: 2px solid transparent;">
          <h3 style="color: #333; margin-top: 0;">Starter</h3>
          <p style="font-size: 28px; color: #1976D2; font-weight: bold; margin: 10px 0;">$1,500</p>
          <p style="color: #666; margin-bottom: 20px;">One-time project</p>
          <ul style="color: #666; list-style: none; padding: 0; margin: 20px 0;">
            <li>✓ Static Website</li>
            <li>✓ Responsive Design</li>
            <li>✓ 5 Pages</li>
          </ul>
          <button style="width: 100%; padding: 12px; background: #1976D2; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">Get Started</button>
        </div>

        <!-- Plan 2 -->
        <div style="background: #f5f5f5; padding: 30px; border-radius: 8px; border: 2px solid #1976D2; box-shadow: 0 4px 12px rgba(25, 118, 210, 0.15);">
          <p style="background: #1976D2; color: white; padding: 8px 12px; border-radius: 4px; display: inline-block; margin-bottom: 15px; font-size: 12px; font-weight: bold;">MOST POPULAR</p>
          <h3 style="color: #333; margin: 10px 0 0 0;">Professional</h3>
          <p style="font-size: 28px; color: #1976D2; font-weight: bold; margin: 10px 0;">$5,000</p>
          <p style="color: #666; margin-bottom: 20px;">Complete web application</p>
          <ul style="color: #666; list-style: none; padding: 0; margin: 20px 0;">
            <li>✓ Custom Web App</li>
            <li>✓ Database Integration</li>
            <li>✓ User Authentication</li>
            <li>✓ API Development</li>
          </ul>
          <button style="width: 100%; padding: 12px; background: #1976D2; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">Get Started</button>
        </div>

        <!-- Plan 3 -->
        <div style="background: #f5f5f5; padding: 30px; border-radius: 8px; border: 2px solid transparent;">
          <h3 style="color: #333; margin-top: 0;">Enterprise</h3>
          <p style="font-size: 28px; color: #1976D2; font-weight: bold; margin: 10px 0;">Custom</p>
          <p style="color: #666; margin-bottom: 20px;">Complex projects</p>
          <ul style="color: #666; list-style: none; padding: 0; margin: 20px 0;">
            <li>✓ Full-Stack Solutions</li>
            <li>✓ Scalability & Performance</li>
            <li>✓ Ongoing Support</li>
            <li>✓ Dedicated Team</li>
          </ul>
          <button style="width: 100%; padding: 12px; background: #1976D2; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">Get Quote</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
</script>

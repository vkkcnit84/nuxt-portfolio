// Form data types
export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

// Service interface
export interface Service {
  id: number
  title: string
  description: string
  icon: string
  features: string[]
  price?: string
}

// Skill interface
export interface Skill {
  category: string
  items: string[]
  icon: string
}

// Pricing plan interface
export interface PricingPlan {
  id: string
  name: string
  price: string | number
  description: string
  features: string[]
  highlighted?: boolean
}

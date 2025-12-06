// Navigation types
export interface MenuItem {
  name: string
  href: string
}

// Project types
export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  image: string
  liveUrl: string
  githubUrl: string
  category: string
}

// Team member types
export interface TeamMember {
  id: string
  name: string
  role: string
  description: string
  image?: string
  social?: {
    linkedin?: string
    twitter?: string
    github?: string
  }
}

// Contact form types
export interface ContactForm {
  firstName: string
  lastName?: string
  email: string
  phone?: string
  subject: string
  message: string
}

// Service types
export interface Service {
  id: string
  title: string
  description: string
  icon: string
  features: string[]
  price?: string
}

// Blog post types
export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  publishedAt: string
  tags: string[]
  image?: string
  slug: string
}

// Testimonial types
export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  content: string
  rating: number
  image?: string
} 
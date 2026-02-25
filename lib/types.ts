export type Salon = {
  id: string
  name: string
  address: string
  city: string
  state: string
  zip: string
  phone: string
  website?: string
  hours?: Record<string, string>
  services: string[]
  photos?: string[]
  rating?: number
  review_count?: number
  premium_status: 'free' | 'premium'
  premium_expires_at?: string
  created_at: string
  updated_at: string
}

export type Review = {
  id: string
  salon_id: string
  rating: number
  text: string
  author: string
  created_at: string
  updated_at: string
}

export type User = {
  id: string
  email: string
  salon_id?: string
  role: 'owner' | 'admin'
  created_at: string
  updated_at: string
}

export type BlogPost = {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string
  published_at: string
  seo_title: string
  seo_description: string
  featured_image?: string
  created_at: string
  updated_at: string
}

export type SearchParams = {
  city?: string
  zip?: string
  service?: string
  rating?: number
  premium_only?: boolean
}

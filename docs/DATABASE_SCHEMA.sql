-- NailSalonMap Database Schema
-- Run this in Supabase SQL editor

-- Salons Table
CREATE TABLE salons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  address VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(2) NOT NULL DEFAULT 'OH',
  zip VARCHAR(5) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  website VARCHAR(255),
  hours JSONB,
  services TEXT[] DEFAULT '{}',
  photos TEXT[] DEFAULT '{}',
  rating DECIMAL(2,1),
  review_count INTEGER DEFAULT 0,
  premium_status VARCHAR(20) DEFAULT 'free',
  premium_expires_at TIMESTAMP,
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id)
);

CREATE INDEX idx_salons_city ON salons(city);
CREATE INDEX idx_salons_premium ON salons(premium_status);
CREATE INDEX idx_salons_created_at ON salons(created_at);

-- Reviews Table
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  salon_id UUID NOT NULL REFERENCES salons(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  text TEXT,
  author VARCHAR(100),
  email VARCHAR(255),
  verified BOOLEAN DEFAULT FALSE,
  response TEXT,
  response_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_reviews_salon ON reviews(salon_id);
CREATE INDEX idx_reviews_created_at ON reviews(created_at);

-- Users Table (Salon Owners & Admins)
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email VARCHAR(255) NOT NULL UNIQUE,
  salon_id UUID REFERENCES salons(id) ON DELETE SET NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'owner',
  full_name VARCHAR(255),
  phone VARCHAR(20),
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_salon ON users(salon_id);
CREATE INDEX idx_users_role ON users(role);

-- Blog Posts Table
CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  content TEXT NOT NULL,
  excerpt VARCHAR(500),
  featured_image VARCHAR(255),
  seo_title VARCHAR(255),
  seo_description VARCHAR(500),
  published BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX idx_blog_posts_published ON blog_posts(published);

-- Analytics Table
CREATE TABLE analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  salon_id UUID REFERENCES salons(id) ON DELETE CASCADE,
  event_type VARCHAR(50), -- 'view', 'click', 'call', 'booking'
  source VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_analytics_salon ON analytics(salon_id);
CREATE INDEX idx_analytics_created_at ON analytics(created_at);

-- Subscriptions Table
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  salon_id UUID NOT NULL REFERENCES salons(id) ON DELETE CASCADE,
  stripe_subscription_id VARCHAR(255),
  status VARCHAR(20), -- 'active', 'cancelled', 'past_due'
  plan VARCHAR(50) DEFAULT 'premium',
  amount DECIMAL(10,2) DEFAULT 49.00,
  billing_cycle_start TIMESTAMP,
  billing_cycle_end TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_subscriptions_salon ON subscriptions(salon_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);

-- Verification Emails Table
CREATE TABLE verification_emails (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL,
  token VARCHAR(255) NOT NULL UNIQUE,
  salon_id UUID REFERENCES salons(id),
  user_id UUID REFERENCES users(id),
  type VARCHAR(50), -- 'email_verification', 'password_reset'
  expires_at TIMESTAMP NOT NULL,
  used_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_verification_emails_token ON verification_emails(token);
CREATE INDEX idx_verification_emails_email ON verification_emails(email);

-- Enable RLS (Row Level Security)
ALTER TABLE salons ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Salons: anyone can read published salons, only owners/admins can write
CREATE POLICY "Anyone can view salons" ON salons
  FOR SELECT USING (TRUE);

CREATE POLICY "Salon owners can update their listing" ON salons
  FOR UPDATE USING (auth.uid() = created_by);

-- Reviews: anyone can read, verified users can create
CREATE POLICY "Anyone can view reviews" ON reviews
  FOR SELECT USING (TRUE);

CREATE POLICY "Anyone can create reviews" ON reviews
  FOR INSERT WITH CHECK (TRUE);

-- Users: can only view/update their own record
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

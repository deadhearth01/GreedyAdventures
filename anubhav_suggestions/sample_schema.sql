-- Greedy Adventures sample SQL schema
-- PostgreSQL-flavored. Use JSON instead of JSONB if using MySQL.

CREATE TABLE adventures (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE countries (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  iso_code TEXT,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE destinations (
  id BIGSERIAL PRIMARY KEY,
  country_id BIGINT REFERENCES countries(id),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE partners (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  website TEXT,
  phone TEXT,
  email TEXT,
  address TEXT,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE experiences (
  id BIGSERIAL PRIMARY KEY,
  adventure_id BIGINT REFERENCES adventures(id),
  destination_id BIGINT REFERENCES destinations(id),
  partner_id BIGINT REFERENCES partners(id),

  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  subtitle TEXT,
  experience_type TEXT,
  level TEXT,

  location_display TEXT,
  duration_label TEXT,
  duration_hours NUMERIC(6,2),
  price NUMERIC(12,2),
  currency TEXT DEFAULT 'INR',

  tag TEXT,
  free_cancellation BOOLEAN DEFAULT false,
  cancellation_policy TEXT,

  short_description TEXT,
  overview TEXT,
  note TEXT,

  languages_json JSONB DEFAULT '[]',
  images_json JSONB DEFAULT '[]',
  snapshots_json JSONB DEFAULT '[]',
  highlights_json JSONB DEFAULT '[]',
  included_json JSONB DEFAULT '[]',
  excluded_json JSONB DEFAULT '[]',
  important_info_json JSONB DEFAULT '{}',
  itinerary_json JSONB DEFAULT '[]',
  faqs_json JSONB DEFAULT '[]',
  booking_options_json JSONB DEFAULT '[]',

  status TEXT DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

CREATE TABLE courses (
  id BIGSERIAL PRIMARY KEY,
  adventure_id BIGINT REFERENCES adventures(id),
  destination_id BIGINT REFERENCES destinations(id),
  partner_id BIGINT REFERENCES partners(id),

  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  course_type TEXT,
  level TEXT,

  duration_label TEXT,
  price NUMERIC(12,2),
  currency TEXT DEFAULT 'INR',

  short_description TEXT,
  overview TEXT,

  images_json JSONB DEFAULT '[]',
  curriculum_json JSONB DEFAULT '[]',
  included_json JSONB DEFAULT '[]',
  excluded_json JSONB DEFAULT '[]',
  requirements_json JSONB DEFAULT '[]',
  faqs_json JSONB DEFAULT '[]',

  status TEXT DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

CREATE TABLE group_trips (
  id BIGSERIAL PRIMARY KEY,
  adventure_id BIGINT REFERENCES adventures(id),
  destination_id BIGINT REFERENCES destinations(id),
  partner_id BIGINT REFERENCES partners(id),

  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  trip_type TEXT,

  start_date DATE,
  end_date DATE,
  duration_label TEXT,

  price NUMERIC(12,2),
  currency TEXT DEFAULT 'INR',
  max_people INT,
  seats_available INT,

  short_description TEXT,
  overview TEXT,

  images_json JSONB DEFAULT '[]',
  itinerary_json JSONB DEFAULT '[]',
  included_json JSONB DEFAULT '[]',
  excluded_json JSONB DEFAULT '[]',
  highlights_json JSONB DEFAULT '[]',
  faqs_json JSONB DEFAULT '[]',

  status TEXT DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

CREATE TABLE shop_products (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category TEXT,
  price NUMERIC(12,2),
  currency TEXT DEFAULT 'INR',
  stock_quantity INT DEFAULT 0,
  description TEXT,
  images_json JSONB DEFAULT '[]',
  status TEXT DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

CREATE TABLE blog_posts (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  adventure_id BIGINT REFERENCES adventures(id),
  destination_id BIGINT REFERENCES destinations(id),
  excerpt TEXT,
  content TEXT,
  cover_image TEXT,
  status TEXT DEFAULT 'draft',
  published_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

CREATE TABLE reviews (
  id BIGSERIAL PRIMARY KEY,
  product_type TEXT NOT NULL CHECK (
    product_type IN ('experience', 'course', 'group_trip', 'shop_product')
  ),
  product_id BIGINT NOT NULL,

  user_name TEXT NOT NULL,
  rating INT CHECK (rating BETWEEN 1 AND 5),
  title TEXT,
  comment TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE enquiries (
  id BIGSERIAL PRIMARY KEY,
  product_type TEXT CHECK (
    product_type IN ('experience', 'course', 'group_trip', 'shop_product')
  ),
  product_id BIGINT,

  adventure_id BIGINT REFERENCES adventures(id),
  destination_id BIGINT REFERENCES destinations(id),

  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  message TEXT,
  source TEXT,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMP DEFAULT now()
);

CREATE INDEX idx_destinations_country ON destinations(country_id);

CREATE INDEX idx_experiences_adventure ON experiences(adventure_id);
CREATE INDEX idx_experiences_destination ON experiences(destination_id);
CREATE INDEX idx_experiences_partner ON experiences(partner_id);

CREATE INDEX idx_courses_adventure ON courses(adventure_id);
CREATE INDEX idx_courses_destination ON courses(destination_id);
CREATE INDEX idx_courses_partner ON courses(partner_id);

CREATE INDEX idx_group_trips_adventure ON group_trips(adventure_id);
CREATE INDEX idx_group_trips_destination ON group_trips(destination_id);
CREATE INDEX idx_group_trips_partner ON group_trips(partner_id);

CREATE INDEX idx_blog_posts_adventure ON blog_posts(adventure_id);
CREATE INDEX idx_blog_posts_destination ON blog_posts(destination_id);

CREATE INDEX idx_reviews_product ON reviews(product_type, product_id);
CREATE INDEX idx_enquiries_product ON enquiries(product_type, product_id);
CREATE INDEX idx_enquiries_adventure ON enquiries(adventure_id);
CREATE INDEX idx_enquiries_destination ON enquiries(destination_id);

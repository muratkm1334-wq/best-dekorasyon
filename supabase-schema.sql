-- Supabase SQL Schema for BEST Dekorasyon & İnşaat
-- Run this in your Supabase SQL Editor: https://app.supabase.com/project/_/sql

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY DEFAULT 'p' || EXTRACT(EPOCH FROM NOW())::TEXT,
  title TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT '',
  year TEXT NOT NULL DEFAULT '',
  cover TEXT NOT NULL DEFAULT '',
  before TEXT NOT NULL DEFAULT '',
  after TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Services table
CREATE TABLE IF NOT EXISTS services (
  id TEXT PRIMARY KEY DEFAULT 's' || EXTRACT(EPOCH FROM NOW())::TEXT,
  icon TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id TEXT PRIMARY KEY DEFAULT 't' || EXTRACT(EPOCH FROM NOW())::TEXT,
  name TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT '',
  text TEXT NOT NULL DEFAULT '',
  rating INTEGER NOT NULL DEFAULT 5,
  approved BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Site content (single row)
CREATE TABLE IF NOT EXISTS site_content (
  id TEXT PRIMARY KEY DEFAULT 'default',
  hero_title TEXT NOT NULL DEFAULT '',
  hero_sub TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  whatsapp TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL DEFAULT ''
);

-- Enable Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

-- Public read policies (everyone can read)
CREATE POLICY "Anyone can read projects" ON projects FOR SELECT USING (true);
CREATE POLICY "Anyone can read services" ON services FOR SELECT USING (true);
CREATE POLICY "Anyone can read testimonials" ON testimonials FOR SELECT USING (true);
CREATE POLICY "Anyone can read site_content" ON site_content FOR SELECT USING (true);

-- Authenticated users can do everything (admin panel)
CREATE POLICY "Authenticated users can manage projects" ON projects FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage services" ON services FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage testimonials" ON testimonials FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage site_content" ON site_content FOR ALL USING (auth.role() = 'authenticated');

-- Seed data
INSERT INTO site_content (id, hero_title, hero_sub, phone, whatsapp, email, address)
VALUES (
  'default',
  'BEST Dekorasyon & İnşaat',
  'Lüks segmentte 20 yıllık tecrübe.',
  '+90 532 624 61 83',
  '905326246183',
  'info@bestdekorasyon.com',
  'Bağdat Caddesi No:142, Kadıköy / İstanbul'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO services (id, icon, title, description, sort_order) VALUES
  ('s1', '🏗', 'Komple Tadilat', 'A''dan Z''ye dairenizi yeniden hayata geçiriyoruz.', 0),
  ('s2', '✦', 'İç Mimari', 'Özgün tasarımlar, lüks malzemeler.', 1),
  ('s3', '◆', 'Mutfak & Banyo', 'Modern, ergonomik ve dayanıklı.', 2),
  ('s4', '▲', 'Villa İnşaatı', 'Anahtar teslim villa projeleri.', 3),
  ('s5', '◇', 'Ofis & Mağaza', 'Markanıza özel kurumsal dekorasyon.', 4),
  ('s6', '❖', 'Akıllı Ev', 'Entegre teknoloji çözümleri.', 5)
ON CONFLICT (id) DO NOTHING;

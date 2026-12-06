-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create site_content table for all text and image content
CREATE TABLE IF NOT EXISTS site_content (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  content_key TEXT UNIQUE NOT NULL,
  content_value TEXT NOT NULL,
  content_type TEXT NOT NULL CHECK (content_type IN ('text', 'image', 'url', 'html')),
  section TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image TEXT,
  link TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create services table
CREATE TABLE IF NOT EXISTS services (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create gallery table
CREATE TABLE IF NOT EXISTS gallery (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT,
  image TEXT NOT NULL,
  category TEXT,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create faq table
CREATE TABLE IF NOT EXISTS faq (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create contact_messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc'::text, NOW());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for all tables
CREATE TRIGGER update_site_content_updated_at BEFORE UPDATE ON site_content
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_services_updated_at BEFORE UPDATE ON services
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_gallery_updated_at BEFORE UPDATE ON gallery
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_faq_updated_at BEFORE UPDATE ON faq
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create storage buckets
INSERT INTO storage.buckets (id, name, public) 
VALUES ('project-images', 'project-images', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public) 
VALUES ('gallery-images', 'gallery-images', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public) 
VALUES ('service-icons', 'service-icons', true)
ON CONFLICT (id) DO NOTHING;

-- Enable Row Level Security
ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE faq ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Create policies for site_content
CREATE POLICY "Enable read access for all users on site_content" ON site_content
  FOR SELECT USING (true);

CREATE POLICY "Enable insert for authenticated users on site_content" ON site_content
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Enable update for authenticated users on site_content" ON site_content
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Enable delete for authenticated users on site_content" ON site_content
  FOR DELETE USING (auth.role() = 'authenticated');

-- Create policies for projects
CREATE POLICY "Enable read access for all users on projects" ON projects
  FOR SELECT USING (true);

CREATE POLICY "Enable insert for authenticated users on projects" ON projects
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Enable update for authenticated users on projects" ON projects
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Enable delete for authenticated users on projects" ON projects
  FOR DELETE USING (auth.role() = 'authenticated');

-- Create policies for services
CREATE POLICY "Enable read access for all users on services" ON services
  FOR SELECT USING (true);

CREATE POLICY "Enable insert for authenticated users on services" ON services
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Enable update for authenticated users on services" ON services
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Enable delete for authenticated users on services" ON services
  FOR DELETE USING (auth.role() = 'authenticated');

-- Create policies for gallery
CREATE POLICY "Enable read access for all users on gallery" ON gallery
  FOR SELECT USING (true);

CREATE POLICY "Enable insert for authenticated users on gallery" ON gallery
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Enable update for authenticated users on gallery" ON gallery
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Enable delete for authenticated users on gallery" ON gallery
  FOR DELETE USING (auth.role() = 'authenticated');

-- Create policies for faq
CREATE POLICY "Enable read access for all users on faq" ON faq
  FOR SELECT USING (true);

CREATE POLICY "Enable insert for authenticated users on faq" ON faq
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Enable update for authenticated users on faq" ON faq
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Enable delete for authenticated users on faq" ON faq
  FOR DELETE USING (auth.role() = 'authenticated');

-- Create policies for contact_messages
CREATE POLICY "Enable insert for all users on contact_messages" ON contact_messages
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable read for authenticated users on contact_messages" ON contact_messages
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Enable update for authenticated users on contact_messages" ON contact_messages
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Enable delete for authenticated users on contact_messages" ON contact_messages
  FOR DELETE USING (auth.role() = 'authenticated');

-- Create storage policies
CREATE POLICY "Allow public read on project-images" ON storage.objects
  FOR SELECT USING (bucket_id = 'project-images');

CREATE POLICY "Allow authenticated upload on project-images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'project-images' AND 
    auth.role() = 'authenticated'
  );

CREATE POLICY "Allow authenticated update on project-images" ON storage.objects
  FOR UPDATE WITH CHECK (
    bucket_id = 'project-images' AND 
    auth.role() = 'authenticated'
  );

CREATE POLICY "Allow authenticated delete on project-images" ON storage.objects
  FOR DELETE WITH CHECK (
    bucket_id = 'project-images' AND 
    auth.role() = 'authenticated'
  );

CREATE POLICY "Allow public read on gallery-images" ON storage.objects
  FOR SELECT USING (bucket_id = 'gallery-images');

CREATE POLICY "Allow authenticated upload on gallery-images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'gallery-images' AND 
    auth.role() = 'authenticated'
  );

CREATE POLICY "Allow authenticated update on gallery-images" ON storage.objects
  FOR UPDATE WITH CHECK (
    bucket_id = 'gallery-images' AND 
    auth.role() = 'authenticated'
  );

CREATE POLICY "Allow authenticated delete on gallery-images" ON storage.objects
  FOR DELETE WITH CHECK (
    bucket_id = 'gallery-images' AND 
    auth.role() = 'authenticated'
  );

CREATE POLICY "Allow public read on service-icons" ON storage.objects
  FOR SELECT USING (bucket_id = 'service-icons');

CREATE POLICY "Allow authenticated upload on service-icons" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'service-icons' AND 
    auth.role() = 'authenticated'
  );

CREATE POLICY "Allow authenticated update on service-icons" ON storage.objects
  FOR UPDATE WITH CHECK (
    bucket_id = 'service-icons' AND 
    auth.role() = 'authenticated'
  );

CREATE POLICY "Allow authenticated delete on service-icons" ON storage.objects
  FOR DELETE WITH CHECK (
    bucket_id = 'service-icons' AND 
    auth.role() = 'authenticated'
  );

-- Insert default site content
INSERT INTO site_content (content_key, content_value, content_type, section, description) VALUES
-- Company Info
('company_name', 'حداد مظلات وسواتر وسندويش بنل', 'text', 'company', 'اسم الشركة'),
('company_phone', '502566093', 'text', 'company', 'رقم الهاتف'),
('company_city', 'الرياض', 'text', 'company', 'المدينة'),
('company_description', 'حداد متخصص في تنفيذ وتصميم كافة أعمال الحدادة والتغليف المعماري والهيكلي، مع التركيز على الجودة واللمسات الفنية التي تجمع بين المتانة والجمال. نقدم خدمات المظلات، السواتر، السندويش بنل، والهياكل الحديدية والشبوك.', 'text', 'company', 'وصف الشركة'),

-- Hero Section
('hero_title', 'حداد مظلات وسواتر وسندويش بنل', 'text', 'hero', 'العنوان الرئيسي'),
('hero_subtitle', 'جودة فنية ومتانة هندسية', 'text', 'hero', 'العنوان الفرعي'),
('hero_paragraph1', 'متخصص في تنفيذ وتصميم كافة أعمال الحدادة والتغليف المعماري والهيكلي، مع التركيز على الجودة واللمسات الفنية التي تجمع بين المتانة والجمال.', 'text', 'hero', 'الفقرة الأولى'),
('hero_paragraph2', 'دقة في التنفيذ: التزام بالقياسات والمواصفات الهندسية لضمان الثبات والأمان. عزل ومتانة: استخدام مواد متطورة تشمل الطلاءات المقاومة للصدأ والتآكل. تصاميم معاصرة: تقديم أشكال حديثة تتناسب مع الواجهات المعمارية المختلفة.', 'text', 'hero', 'الفقرة الثانية'),
('hero_background_image', '', 'image', 'hero', 'صورة الخلفية'),

-- Why Choose Us
('why_choose_title', 'لماذا تختارنا؟', 'text', 'why_choose', 'عنوان القسم'),
('why_choose_subtitle', 'نقدم لك أفضل الخدمات بأعلى معايير الجودة', 'text', 'why_choose', 'العنوان الفرعي'),

-- Contact Section
('contact_title', 'تواصل معنا', 'text', 'contact', 'عنوان قسم التواصل'),
('contact_description', 'نحن هنا لمساعدتك في تحقيق مشاريعك بأفضل النتائج', 'text', 'contact', 'وصف قسم التواصل'),
('contact_address', 'الرياض، المملكة العربية السعودية', 'text', 'contact', 'العنوان'),
('contact_email', 'info@muthallat.com', 'text', 'contact', 'البريد الإلكتروني'),
('contact_whatsapp', '966502566093', 'text', 'contact', 'رقم الواتساب'),

-- Footer
('footer_about', 'حداد مظلات وسواتر وسندويش بنل - شريكك الموثوق في تنفيذ جميع أعمال الحدادة والتغليف المعماري والهيكلي بأعلى معايير الجودة.', 'text', 'footer', 'عن الشركة في الفوتر'),
('footer_copyright', 'جميع الحقوق محفوظة © 2024', 'text', 'footer', 'نص حقوق النشر')
ON CONFLICT (content_key) DO NOTHING;

-- Insert default services
INSERT INTO services (title, description, icon, display_order) VALUES
('المظلات', 'تنفيذ مظلات السيارات، الساحات، المسابح، والجلسات الخارجية', 'umbrella', 1),
('السواتر', 'سواتر الخصوصية للمنازل والفيلل (حديد مجدول، شرائح، قماشية، بلاستيك)', 'shield', 2),
('السندويش بنل', 'بناء وتغطية الملاحق، الغرف الجاهزة، والمستودعات', 'building', 3),
('الهياكل الحديدية', 'تصميم وتنفيذ الهياكل المعدنية للمستودعات ومرابض السيارات', 'wrench', 4),
('الشبوك', 'تركيب الشبوك والتغطيات الحماية المختلفة', 'grid', 5),
('البرجولات', 'مظلات خشبية وحديدية (البرجولات) للجلسات الخارجية', 'home', 6),
('أقمشة PVC', 'استخدام أفضل أنواع الأقمشة PVC وبولي إيثيلين', 'layers', 7),
('العزل الحراري', 'ألواح عازلة للحرارة والصوت ومقاومة للعوامل الجوية', 'thermometer', 8)
ON CONFLICT DO NOTHING;

-- Insert default projects
INSERT INTO projects (title, description, image, link, display_order) VALUES
('المظلات', 'تنفيذ مظلات السيارات، الساحات، المسابح، والجلسات الخارجية بأفضل أنواع الأقمشة.', '/images/canopies.jpg', '/canopies-detail', 1),
('السواتر', 'سواتر الخصوصية للمنازل والفيلل (حديد مجدول، شرائح، قماشية، بلاستيك معالج).', '/images/shutters.jpg', '/LaserShutters-detail', 2),
('السندويش بنل', 'بناء وتغطية الملاحق، الغرف الجاهزة، والمستودعات بألواح عازلة.', '/images/sandwich.jpg', '/sandwich-panel-detail', 3),
('الهياكل الحديدية', 'تصميم وتنفيذ الهياكل المعدنية للمستودعات ومرابض السيارات.', '/images/warehouses.jpg', '/warehouses-detail', 4),
('الشبوك', 'تركيب الشبوك والتغطيات الحماية المختلفة.', '/images/netting.jpg', '/woodcladding-detail', 5),
('البرجولات', 'مظلات خشبية وحديدية (البرجولات) للجلسات الخارجية بتصاميم معاصرة.', '/images/pergolas.jpg', '/woodcladding-detail', 6)
ON CONFLICT DO NOTHING;

-- Insert default FAQ
INSERT INTO faq (question, answer, display_order) VALUES
('ما هي أنواع المظلات التي تقدمونها؟', 'نقدم مظلات السيارات، الساحات، المسابح، والجلسات الخارجية بأنواع مختلفة من الأقمشة عالية الجودة.', 1),
('هل تقدمون خدمات الصيانة؟', 'نعم، نقدم خدمات الصيانة الدورية للمظلات والسواتر والهياكل الحديدية.', 2),
('ما هي المدة الزمنية لتنفيذ المشروع؟', 'تعتمد المدة على حجم المشروع ونوع العمل، ونحدد المدة الزمنية بعد معاينة الموقع.', 3),
('هل تقدمون ضمان على الأعمال؟', 'نعم، نقدم ضمان على جميع أعمالنا حسب نوع العمل والمواد المستخدمة.', 4),
('هل يمكنكم العمل خارج الرياض؟', 'نعم، نعمل في جميع مناطق المملكة العربية السعودية.', 5)
ON CONFLICT DO NOTHING;

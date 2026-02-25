-- NailSalonMap Seed Data
-- Southwest Ohio nail salons for MVP testing

-- Cincinnati Salons
INSERT INTO salons (name, address, city, state, zip, phone, website, hours, services, rating, review_count, premium_status, verified) VALUES
('Lotus Nails & Spa', '123 Main St', 'Cincinnati', 'OH', '45202', '(513) 555-0001', 'https://lotusnails.example.com', '{"Monday":"10:00 AM - 7:00 PM","Tuesday":"10:00 AM - 7:00 PM","Wednesday":"10:00 AM - 7:00 PM","Thursday":"10:00 AM - 7:00 PM","Friday":"10:00 AM - 8:00 PM","Saturday":"10:00 AM - 8:00 PM","Sunday":"Closed"}', ARRAY['Gel Nails','Acrylics','Manicures','Pedicures','Nail Art'], 4.8, 124, 'premium', true),
('Crystal Nails', '456 Oak Ave', 'Cincinnati', 'OH', '45211', '(513) 555-0002', NULL, '{"Monday":"10:00 AM - 6:00 PM","Tuesday":"10:00 AM - 6:00 PM","Wednesday":"10:00 AM - 6:00 PM","Thursday":"10:00 AM - 7:00 PM","Friday":"10:00 AM - 7:00 PM","Saturday":"11:00 AM - 6:00 PM","Sunday":"Closed"}', ARRAY['Gel Nails','Dip Powder','Pedicures'], 4.6, 89, 'free', true),
('Elite Nail Studio', '789 Madison Ave', 'Cincinnati', 'OH', '45214', '(513) 555-0003', NULL, '{"Monday":"10:00 AM - 7:00 PM","Tuesday":"10:00 AM - 7:00 PM","Wednesday":"10:00 AM - 7:00 PM","Thursday":"10:00 AM - 7:00 PM","Friday":"10:00 AM - 8:00 PM","Saturday":"9:00 AM - 5:00 PM","Sunday":"Closed"}', ARRAY['Acrylics','Gel Nails','Extensions','Nail Art'], 4.7, 156, 'premium', true),
('Urban Nails', '234 Vine St', 'Cincinnati', 'OH', '45202', '(513) 555-0004', NULL, '{"Monday":"11:00 AM - 7:00 PM","Tuesday":"11:00 AM - 7:00 PM","Wednesday":"11:00 AM - 7:00 PM","Thursday":"11:00 AM - 8:00 PM","Friday":"11:00 AM - 8:00 PM","Saturday":"10:00 AM - 6:00 PM","Sunday":"12:00 PM - 5:00 PM"}', ARRAY['Gel Nails','Manicures','Pedicures'], 4.5, 67, 'free', true),
('Divine Nails & Spa', '567 Race St', 'Cincinnati', 'OH', '45202', '(513) 555-0005', 'https://divinenails.example.com', '{"Monday":"10:00 AM - 7:00 PM","Tuesday":"10:00 AM - 7:00 PM","Wednesday":"10:00 AM - 7:00 PM","Thursday":"10:00 AM - 7:00 PM","Friday":"10:00 AM - 8:00 PM","Saturday":"10:00 AM - 8:00 PM","Sunday":"Closed"}', ARRAY['Gel Nails','Acrylics','Dip Powder','Manicures','Pedicures','Nail Art'], 4.9, 203, 'premium', true),
('Glam Nails', '890 Walnut St', 'Cincinnati', 'OH', '45202', '(513) 555-0006', NULL, '{"Monday":"10:00 AM - 6:30 PM","Tuesday":"10:00 AM - 6:30 PM","Wednesday":"10:00 AM - 6:30 PM","Thursday":"10:00 AM - 7:00 PM","Friday":"10:00 AM - 7:00 PM","Saturday":"10:00 AM - 5:00 PM","Sunday":"Closed"}', ARRAY['Acrylics','Gel Nails','Pedicures'], 4.4, 45, 'free', true),

-- Dayton Salons
('Dayton Nails Studio', '321 Main St', 'Dayton', 'OH', '45402', '(937) 555-0001', NULL, '{"Monday":"10:00 AM - 7:00 PM","Tuesday":"10:00 AM - 7:00 PM","Wednesday":"10:00 AM - 7:00 PM","Thursday":"10:00 AM - 7:00 PM","Friday":"10:00 AM - 8:00 PM","Saturday":"10:00 AM - 6:00 PM","Sunday":"Closed"}', ARRAY['Gel Nails','Acrylics','Extensions'], 4.7, 156, 'premium', true),
('Premier Nails', '654 Main St', 'Dayton', 'OH', '45402', '(937) 555-0002', NULL, '{"Monday":"10:00 AM - 6:00 PM","Tuesday":"10:00 AM - 6:00 PM","Wednesday":"10:00 AM - 6:00 PM","Thursday":"10:00 AM - 7:00 PM","Friday":"10:00 AM - 7:00 PM","Saturday":"11:00 AM - 5:00 PM","Sunday":"Closed"}', ARRAY['Gel Nails','Manicures','Pedicures'], 4.3, 52, 'free', true),
('Artistry Nails', '987 Main St', 'Dayton', 'OH', '45402', '(937) 555-0003', 'https://artistrynails.example.com', '{"Monday":"10:00 AM - 7:00 PM","Tuesday":"10:00 AM - 7:00 PM","Wednesday":"10:00 AM - 7:00 PM","Thursday":"10:00 AM - 7:00 PM","Friday":"10:00 AM - 8:00 PM","Saturday":"10:00 AM - 8:00 PM","Sunday":"Closed"}', ARRAY['Acrylics','Gel Nails','Dip Powder','Nail Art','Extensions'], 4.8, 178, 'premium', true),
('Spa Nails', '246 Jefferson Ave', 'Dayton', 'OH', '45402', '(937) 555-0004', NULL, '{"Monday":"11:00 AM - 7:00 PM","Tuesday":"11:00 AM - 7:00 PM","Wednesday":"11:00 AM - 7:00 PM","Thursday":"11:00 AM - 8:00 PM","Friday":"11:00 AM - 8:00 PM","Saturday":"10:00 AM - 6:00 PM","Sunday":"Closed"}', ARRAY['Manicures','Pedicures','Gel Nails'], 4.6, 98, 'free', true),

-- Springfield Salons
('Springfield Nails', '111 Main St', 'Springfield', 'OH', '45501', '(937) 555-0001', NULL, '{"Monday":"10:00 AM - 6:00 PM","Tuesday":"10:00 AM - 6:00 PM","Wednesday":"10:00 AM - 6:00 PM","Thursday":"10:00 AM - 7:00 PM","Friday":"10:00 AM - 7:00 PM","Saturday":"10:00 AM - 5:00 PM","Sunday":"Closed"}', ARRAY['Gel Nails','Acrylics'], 4.5, 71, 'free', true),
('Shine Nail Studio', '222 Main St', 'Springfield', 'OH', '45501', '(937) 555-0002', 'https://shinenails.example.com', '{"Monday":"10:00 AM - 7:00 PM","Tuesday":"10:00 AM - 7:00 PM","Wednesday":"10:00 AM - 7:00 PM","Thursday":"10:00 AM - 7:00 PM","Friday":"10:00 AM - 8:00 PM","Saturday":"11:00 AM - 6:00 PM","Sunday":"Closed"}', ARRAY['Gel Nails','Manicures','Pedicures','Nail Art'], 4.7, 134, 'premium', true),
('Beauty Nails', '333 Main St', 'Springfield', 'OH', '45501', '(937) 555-0003', NULL, '{"Monday":"10:00 AM - 6:00 PM","Tuesday":"10:00 AM - 6:00 PM","Wednesday":"10:00 AM - 6:00 PM","Thursday":"10:00 AM - 6:30 PM","Friday":"10:00 AM - 7:00 PM","Saturday":"10:00 AM - 5:00 PM","Sunday":"Closed"}', ARRAY['Acrylics','Pedicures'], 4.2, 38, 'free', true);

-- Sample Reviews
INSERT INTO reviews (salon_id, rating, text, author, verified) 
SELECT id, 5, 'Amazing experience! The staff was so friendly and professional.', 'Sarah M.', true FROM salons WHERE name = 'Lotus Nails & Spa' LIMIT 1;

INSERT INTO reviews (salon_id, rating, text, author, verified) 
SELECT id, 5, 'Best nails I''ve ever had. Will definitely be back!', 'Jessica T.', true FROM salons WHERE name = 'Lotus Nails & Spa' LIMIT 1;

INSERT INTO reviews (salon_id, rating, text, author, verified) 
SELECT id, 4, 'Good service, clean space, reasonable prices.', 'Amanda K.', true FROM salons WHERE name = 'Crystal Nails' LIMIT 1;

INSERT INTO reviews (salon_id, rating, text, author, verified) 
SELECT id, 5, 'Perfect nails every time. These ladies are artists!', 'Nicole P.', true FROM salons WHERE name = 'Elite Nail Studio' LIMIT 1;

INSERT INTO reviews (salon_id, rating, text, author, verified) 
SELECT id, 5, 'Absolutely love this place. They really listen to what you want.', 'Michelle L.', true FROM salons WHERE name = 'Divine Nails & Spa' LIMIT 1;

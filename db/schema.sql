-- Mini Product Listing - PostgreSQL Schema & Seed Data
-- Run with: psql -d mini_product_listing -f db/schema.sql

CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Seed 12 products (includes the 3 starter rows + 9 realistic additions)
INSERT INTO products (name, category, price) VALUES
  ('Wireless Mouse', 'Accessories', 799.00),
  ('Mechanical Keyboard', 'Accessories', 3499.00),
  ('27 inch Monitor', 'Displays', 15999.00),
  ('USB-C Multiport Hub', 'Accessories', 1899.00),
  ('24 inch IPS Monitor', 'Displays', 11499.00),
  ('Noise Cancelling Headphones', 'Audio', 6999.00),
  ('USB Condenser Microphone', 'Audio', 2899.00),
  ('1TB NVMe External SSD', 'Storage', 7499.00),
  ('128GB USB 3.2 Flash Drive', 'Storage', 899.00),
  ('Wi-Fi 6 Dual-Band Router', 'Networking', 4299.00),
  ('1080p Autofocus Webcam', 'Accessories', 2499.00),
  ('Laptop Cooling Stand', 'Accessories', 1299.00);

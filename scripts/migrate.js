/* eslint-disable */
const fs = require('fs');
const path = require('path');
const { Client } = require('pg');

// Parse database URL, trimming any potential quotes or whitespace
const dotenvPath = path.join(__dirname, '../.env');
let connectionString = process.env.DATABASE_STRING;
if (!connectionString && fs.existsSync(dotenvPath)) {
  const envContent = fs.readFileSync(dotenvPath, 'utf-8');
  const match = envContent.match(/DATABASE_STRING\s*=\s*(.+)/);
  if (match) {
    connectionString = match[1].trim();
  }
}

if (!connectionString) {
  console.error("Error: DATABASE_STRING is not defined in process.env or .env file.");
  process.exit(1);
}

connectionString = connectionString.trim().replace(/^['"]|['"]$/g, '');

const ssl = connectionString.includes('sslmode=require') || connectionString.includes('neon.tech')
  ? { rejectUnauthorized: false }
  : false;

const client = new Client({
  connectionString,
  ssl
});

async function main() {
  console.log("Connecting to PostgreSQL...");
  await client.connect();
  console.log("Connected successfully.");

  // Drop tables
  console.log("Dropping existing tables if they exist...");
  await client.query(`
    DROP TABLE IF EXISTS services cascade;
    DROP TABLE IF EXISTS boroughs cascade;
    DROP TABLE IF EXISTS brands cascade;
    DROP TABLE IF EXISTS blog cascade;
    DROP TABLE IF EXISTS faqs cascade;
    DROP TABLE IF EXISTS business cascade;
    DROP TABLE IF EXISTS admin cascade;
  `);

  // Create tables
  console.log("Creating tables...");
  await client.query(`
    CREATE TABLE admin (
      id INT PRIMARY KEY DEFAULT 1,
      password VARCHAR(255) NOT NULL,
      token_secret VARCHAR(255) NOT NULL,
      CONSTRAINT one_row_admin CHECK (id = 1)
    );

    CREATE TABLE business (
      id INT PRIMARY KEY DEFAULT 1,
      name VARCHAR(255) NOT NULL,
      phone VARCHAR(50) NOT NULL,
      phone_link VARCHAR(50) NOT NULL,
      email VARCHAR(255) NOT NULL,
      street_address VARCHAR(255) NOT NULL,
      address_locality VARCHAR(100) NOT NULL,
      address_region VARCHAR(50) NOT NULL,
      postal_code VARCHAR(20) NOT NULL,
      price_range VARCHAR(20) NOT NULL,
      latitude VARCHAR(50) NOT NULL,
      longitude VARCHAR(50) NOT NULL,
      CONSTRAINT one_row CHECK (id = 1)
    );

    CREATE TABLE faqs (
      id SERIAL PRIMARY KEY,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      sort_order INT NOT NULL DEFAULT 0
    );

    CREATE TABLE blog (
      slug VARCHAR(255) PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      date VARCHAR(100) NOT NULL,
      author VARCHAR(255) NOT NULL,
      category VARCHAR(255) NOT NULL,
      read_time VARCHAR(50) NOT NULL
    );

    CREATE TABLE brands (
      slug VARCHAR(255) PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      tagline TEXT NOT NULL,
      long_description TEXT NOT NULL,
      common_issues JSONB NOT NULL,
      repairs_offered JSONB NOT NULL,
      local_expert_name VARCHAR(255) NOT NULL
    );

    CREATE TABLE boroughs (
      slug VARCHAR(255) PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      tagline TEXT NOT NULL,
      image VARCHAR(255) NOT NULL,
      long_description TEXT NOT NULL,
      zip_codes JSONB NOT NULL,
      local_tech_name VARCHAR(255) NOT NULL,
      landmarks JSONB NOT NULL
    );

    CREATE TABLE services (
      slug VARCHAR(255) PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      icon_name VARCHAR(255) NOT NULL,
      image VARCHAR(255),
      color VARCHAR(50),
      tagline TEXT NOT NULL,
      long_description TEXT NOT NULL,
      common_problems JSONB NOT NULL,
      benefits JSONB NOT NULL,
      faqs JSONB NOT NULL
    );
  `);
  console.log("Tables created successfully.");

  // Seeding Admin
  console.log("Seeding admin...");
  const adminData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/admin.json'), 'utf-8'));
  await client.query(
    'INSERT INTO admin (id, password, token_secret) VALUES (1, $1, $2)',
    [adminData.password, adminData.token_secret]
  );

  // Seeding Business Settings
  console.log("Seeding business settings...");
  const businessData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/business.json'), 'utf-8'));
  await client.query(
    `INSERT INTO business (
      id, name, phone, phone_link, email, street_address, 
      address_locality, address_region, postal_code, price_range, latitude, longitude
    ) VALUES (1, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
    [
      businessData.name,
      businessData.phone,
      businessData.phoneLink,
      businessData.email,
      businessData.streetAddress,
      businessData.addressLocality,
      businessData.addressRegion,
      businessData.postalCode,
      businessData.priceRange,
      businessData.latitude,
      businessData.longitude,
    ]
  );

  // Seeding FAQs
  console.log("Seeding FAQs...");
  const faqsData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/faqs.json'), 'utf-8'));
  for (let i = 0; i < faqsData.length; i++) {
    const faq = faqsData[i];
    await client.query(
      'INSERT INTO faqs (question, answer, sort_order) VALUES ($1, $2, $3)',
      [faq.question, faq.answer, i]
    );
  }

  // Seeding Blog
  console.log("Seeding blog...");
  const blogData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/blog.json'), 'utf-8'));
  for (const post of blogData) {
    await client.query(
      `INSERT INTO blog (slug, title, excerpt, content, date, author, category, read_time)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [post.slug, post.title, post.excerpt, post.content, post.date, post.author, post.category, post.readTime]
    );
  }

  // Seeding Brands
  console.log("Seeding brands...");
  const brandsData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/brands.json'), 'utf-8'));
  for (const brand of brandsData) {
    await client.query(
      `INSERT INTO brands (slug, name, title, description, tagline, long_description, common_issues, repairs_offered, local_expert_name)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [
        brand.slug,
        brand.name,
        brand.title,
        brand.description,
        brand.tagline,
        brand.longDescription,
        JSON.stringify(brand.commonIssues),
        JSON.stringify(brand.repairsOffered),
        brand.localExpertName
      ]
    );
  }

  // Seeding Boroughs
  console.log("Seeding boroughs...");
  const boroughsData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/boroughs.json'), 'utf-8'));
  for (const boro of boroughsData) {
    await client.query(
      `INSERT INTO boroughs (slug, name, title, description, tagline, image, long_description, zip_codes, local_tech_name, landmarks)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
      [
        boro.slug,
        boro.name,
        boro.title,
        boro.description,
        boro.tagline,
        boro.image,
        boro.longDescription,
        JSON.stringify(boro.zipCodes),
        boro.localTechName,
        JSON.stringify(boro.landmarks)
      ]
    );
  }

  // Seeding Services
  console.log("Seeding services...");
  const servicesData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/services.json'), 'utf-8'));
  for (const svc of servicesData) {
    await client.query(
      `INSERT INTO services (slug, name, title, description, icon_name, image, color, tagline, long_description, common_problems, benefits, faqs)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
      [
        svc.slug,
        svc.name,
        svc.title,
        svc.description,
        svc.iconName,
        svc.image || null,
        svc.color || null,
        svc.tagline,
        svc.longDescription,
        JSON.stringify(svc.commonProblems),
        JSON.stringify(svc.benefits),
        JSON.stringify(svc.faqs)
      ]
    );
  }

  console.log("Database seeded successfully!");
}

main()
  .catch((err) => {
    console.error("Migration failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await client.end();
  });

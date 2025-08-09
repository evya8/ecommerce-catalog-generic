# 📦 E-Commerce Catalog - Sample Data Setup

## 🚀 How to Add Sample Products with Stock Images

After setting up your Django backend, run this command to populate your database with sample products and categories:

```bash
# Navigate to the backend directory
cd backend

# Run the Django management command
python manage.py populate_products
```

### Options:

```bash
# Clear existing data and add fresh sample data
python manage.py populate_products --clear

# Just add sample data (won't duplicate existing items)
python manage.py populate_products
```

## 📋 What Gets Created:

### Categories (5):
- **Electronics** - Headphones, smartwatches, speakers, cables, etc.
- **Fashion** - Clothing, bags, shoes, accessories
- **Home & Garden** - Lamps, pillows, plant pots, diffusers, tools
- **Books** - Programming, mindfulness, cooking, travel guides
- **Sports & Fitness** - Yoga mats, dumbbells, resistance bands, water bottles

### Products (20+):
Each product includes:
- ✅ High-quality product images (400x400px from Unsplash)
- ✅ Detailed descriptions
- ✅ Realistic pricing
- ✅ Stock quantities
- ✅ Sample reviews and ratings

### Sample Data:
- 📦 20+ products across 5 categories
- ⭐ Sample reviews with 3-5 star ratings
- 🖼️ Professional product images automatically downloaded and resized
- 👤 Sample reviewer account

## 🛠️ Requirements:

Make sure you have these Python packages installed:
```bash
pip install Pillow requests
```

## 🌐 Image Sources:

All product images are sourced from **Unsplash** - a free stock photo service that provides high-quality images for commercial use.

## 🎯 Ready to Test:

After running the command, your e-commerce site will have:
- Beautiful product catalog with real images
- Functional categories and filtering
- Sample reviews and ratings
- Professional-looking product pages

Perfect for testing, demos, or as a starting point for your real product catalog!

---

## 🔗 New Static Pages Added:

- **About Us** - `/about` - Company story and mission
- **Contact** - `/contact` - Contact form and information  
- **Help Center** - `/help` - FAQ and support topics
- **Returns** - `/returns` - Return policy and process
- **Shipping** - `/shipping` - Shipping options and information
- **Privacy Policy** - `/privacy` - Data privacy and security information

All pages are fully responsive and styled with modern CSS! 🎨

from django.core.management.base import BaseCommand
from django.utils.text import slugify
from products.models import Category, Product
import requests
from django.core.files.base import ContentFile
from django.core.files.storage import default_storage
from PIL import Image
import io
import random


class Command(BaseCommand):
    help = 'Populate database with sample products and categories'

    def add_arguments(self, parser):
        parser.add_argument(
            '--clear',
            action='store_true',
            help='Clear existing products and categories before adding new ones',
        )

    def handle(self, *args, **options):
        if options['clear']:
            self.stdout.write(self.style.WARNING('Clearing existing data...'))
            Product.objects.all().delete()
            Category.objects.all().delete()
            self.stdout.write(self.style.SUCCESS('Data cleared successfully'))

        # Create categories
        categories_data = [
            {
                'name': 'Electronics',
                'description': 'Cutting-edge technology and electronic devices for modern living',
                'products': [
                    {
                        'title': 'Wireless Bluetooth Headphones',
                        'description': 'Premium quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.',
                        'price': 199.99,
                        'stock': 50,
                        'image_url': 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'
                    },
                    {
                        'title': 'Smart Fitness Watch',
                        'description': 'Track your health and fitness with this advanced smartwatch featuring heart rate monitoring, GPS, and waterproof design.',
                        'price': 299.99,
                        'stock': 30,
                        'image_url': 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop'
                    },
                    {
                        'title': 'Portable Bluetooth Speaker',
                        'description': 'Compact wireless speaker with powerful sound, 12-hour battery life, and rugged waterproof design for outdoor adventures.',
                        'price': 89.99,
                        'stock': 75,
                        'image_url': 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop'
                    },
                    {
                        'title': 'USB-C Fast Charging Cable',
                        'description': 'Durable 6-foot USB-C charging cable with fast charging support and reinforced connectors for long-lasting use.',
                        'price': 24.99,
                        'stock': 100,
                        'image_url': 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop'
                    },
                    {
                        'title': 'Wireless Phone Charger',
                        'description': 'Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator and safety features.',
                        'price': 39.99,
                        'stock': 60,
                        'image_url': 'https://images.unsplash.com/photo-1585333398316-e15c6ab1d636?w=400&h=400&fit=crop'
                    }
                ]
            },
            {
                'name': 'Fashion',
                'description': 'Trendy clothing and accessories for every style and occasion',
                'products': [
                    {
                        'title': 'Classic Denim Jacket',
                        'description': 'Timeless denim jacket made from premium cotton. Perfect for layering and available in multiple washes and sizes.',
                        'price': 79.99,
                        'stock': 40,
                        'image_url': 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=400&fit=crop'
                    },
                    {
                        'title': 'Leather Crossbody Bag',
                        'description': 'Elegant genuine leather crossbody bag with adjustable strap and multiple compartments. Perfect for everyday use.',
                        'price': 149.99,
                        'stock': 25,
                        'image_url': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop'
                    },
                    {
                        'title': 'Comfortable Running Shoes',
                        'description': 'Lightweight athletic shoes with breathable mesh upper and cushioned sole for maximum comfort during workouts.',
                        'price': 119.99,
                        'stock': 80,
                        'image_url': 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop'
                    },
                    {
                        'title': 'Vintage Sunglasses',
                        'description': 'Retro-style sunglasses with UV protection and durable frames. A perfect accessory for any outfit.',
                        'price': 59.99,
                        'stock': 90,
                        'image_url': 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop'
                    },
                    {
                        'title': 'Cozy Winter Scarf',
                        'description': 'Soft and warm winter scarf made from premium wool blend. Available in multiple colors to match any style.',
                        'price': 34.99,
                        'stock': 70,
                        'image_url': 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400&h=400&fit=crop'
                    }
                ]
            },
            {
                'name': 'Home & Garden',
                'description': 'Beautiful items to enhance your living space and garden',
                'products': [
                    {
                        'title': 'Modern Table Lamp',
                        'description': 'Sleek and modern table lamp with adjustable brightness and USB charging port. Perfect for bedside or office use.',
                        'price': 89.99,
                        'stock': 35,
                        'image_url': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
                    },
                    {
                        'title': 'Decorative Throw Pillows Set',
                        'description': 'Set of 2 decorative throw pillows with removable covers. Made from soft fabric in modern patterns.',
                        'price': 49.99,
                        'stock': 55,
                        'image_url': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop'
                    },
                    {
                        'title': 'Ceramic Plant Pot',
                        'description': 'Beautiful hand-crafted ceramic plant pot with drainage hole. Perfect for indoor plants and modern home decor.',
                        'price': 29.99,
                        'stock': 120,
                        'image_url': 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=400&fit=crop'
                    },
                    {
                        'title': 'Essential Oil Diffuser',
                        'description': 'Ultrasonic aromatherapy diffuser with LED lights and timer settings. Create a relaxing atmosphere at home.',
                        'price': 69.99,
                        'stock': 45,
                        'image_url': 'https://images.unsplash.com/photo-1621896650071-3f9bb8a5e40e?w=400&h=400&fit=crop'
                    },
                    {
                        'title': 'Garden Tool Set',
                        'description': 'Complete 5-piece garden tool set with ergonomic handles and durable steel construction. Includes storage bag.',
                        'price': 79.99,
                        'stock': 30,
                        'image_url': 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop'
                    }
                ]
            },
            {
                'name': 'Books',
                'description': 'Expand your knowledge with our curated collection of books',
                'products': [
                    {
                        'title': 'The Art of Programming',
                        'description': 'Comprehensive guide to modern programming practices and software development. Perfect for beginners and professionals.',
                        'price': 45.99,
                        'stock': 60,
                        'image_url': 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop'
                    },
                    {
                        'title': 'Mindfulness and Meditation',
                        'description': 'Learn the art of mindfulness and meditation with practical exercises and guided techniques for daily life.',
                        'price': 19.99,
                        'stock': 85,
                        'image_url': 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop'
                    },
                    {
                        'title': 'Healthy Cooking Cookbook',
                        'description': 'Collection of delicious and nutritious recipes for maintaining a healthy lifestyle. Includes meal planning tips.',
                        'price': 32.99,
                        'stock': 40,
                        'image_url': 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=400&fit=crop'
                    },
                    {
                        'title': 'Travel Photography Guide',
                        'description': 'Master the art of travel photography with tips from professional photographers. Includes gear recommendations.',
                        'price': 38.99,
                        'stock': 50,
                        'image_url': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
                    }
                ]
            },
            {
                'name': 'Sports & Fitness',
                'description': 'Equipment and gear for active lifestyles and fitness enthusiasts',
                'products': [
                    {
                        'title': 'Yoga Mat Premium',
                        'description': 'High-quality non-slip yoga mat with extra cushioning and eco-friendly materials. Perfect for all types of yoga practice.',
                        'price': 59.99,
                        'stock': 65,
                        'image_url': 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop'
                    },
                    {
                        'title': 'Adjustable Dumbbells Set',
                        'description': 'Space-saving adjustable dumbbells with quick-change weight system. Perfect for home workouts and strength training.',
                        'price': 199.99,
                        'stock': 20,
                        'image_url': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop'
                    },
                    {
                        'title': 'Resistance Bands Set',
                        'description': 'Complete resistance bands set with multiple resistance levels and door anchor. Great for full-body workouts.',
                        'price': 39.99,
                        'stock': 95,
                        'image_url': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop'
                    },
                    {
                        'title': 'Sports Water Bottle',
                        'description': 'Insulated stainless steel water bottle that keeps drinks cold for 24 hours or hot for 12 hours. Leak-proof design.',
                        'price': 24.99,
                        'stock': 150,
                        'image_url': 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=400&fit=crop'
                    }
                ]
            }
        ]

        self.stdout.write(self.style.SUCCESS('Creating categories and products...'))

        for category_data in categories_data:
            category, created = Category.objects.get_or_create(
                name=category_data['name'],
                defaults={
                    'description': category_data['description'],
                    'slug': slugify(category_data['name'])
                }
            )
            
            if created:
                self.stdout.write(f"Created category: {category.name}")
            else:
                self.stdout.write(f"Category already exists: {category.name}")

            for product_data in category_data['products']:
                product, created = Product.objects.get_or_create(
                    title=product_data['title'],
                    category=category,
                    defaults={
                        'description': product_data['description'],
                        'price': product_data['price'],
                        'stock': product_data['stock']
                    }
                )
                
                if created:
                    self.stdout.write(f"  Created product: {product.title}")
                    
                    # Download and save image
                    try:
                        self.stdout.write(f"    Downloading image for {product.title}...")
                        image_url = product_data['image_url']
                        response = requests.get(image_url, timeout=10)
                        response.raise_for_status()
                        
                        # Create image file
                        img_temp = io.BytesIO(response.content)
                        img = Image.open(img_temp)
                        
                        # Convert to RGB if necessary (for JPEG)
                        if img.mode in ("RGBA", "P"):
                            img = img.convert("RGB")
                        
                        # Resize image to consistent size
                        img = img.resize((400, 400), Image.Resampling.LANCZOS)
                        
                        # Save to BytesIO
                        img_io = io.BytesIO()
                        img.save(img_io, format='JPEG', quality=85)
                        img_io.seek(0)
                        
                        # Save to product
                        filename = f"{slugify(product.title)}.jpg"
                        product.image.save(
                            filename,
                            ContentFile(img_io.getvalue()),
                            save=True
                        )
                        self.stdout.write(f"    ✓ Image saved for {product.title}")
                        
                    except Exception as e:
                        self.stdout.write(
                            self.style.WARNING(f"    Could not download image for {product.title}: {str(e)}")
                        )
                else:
                    self.stdout.write(f"  Product already exists: {product.title}")

        # Add some sample reviews
        self.stdout.write(self.style.SUCCESS('Adding sample reviews...'))
        products = Product.objects.all()
        
        sample_reviews = [
            "Great quality product! Highly recommended.",
            "Excellent value for money. Very satisfied with my purchase.",
            "Good product but delivery took a bit longer than expected.",
            "Perfect! Exactly what I was looking for.",
            "Amazing quality and fast shipping. Will buy again!",
            "Nice product overall. Would recommend to others.",
            "Decent quality for the price point.",
            "Fantastic! Exceeded my expectations.",
            "Good quality but could be improved.",
            "Love it! Perfect for my needs."
        ]
        
        # Import User model here to avoid circular imports
        from django.contrib.auth.models import User
        from products.models import Review
        
        # Create a sample user for reviews if none exists
        sample_user, created = User.objects.get_or_create(
            username='sample_reviewer',
            defaults={
                'email': 'reviewer@example.com',
                'first_name': 'Sample',
                'last_name': 'Reviewer'
            }
        )
        
        for product in products[:10]:  # Add reviews to first 10 products
            if not Review.objects.filter(product=product, user=sample_user).exists():
                Review.objects.create(
                    product=product,
                    user=sample_user,
                    rating=random.randint(3, 5),
                    comment=random.choice(sample_reviews)
                )
                self.stdout.write(f"  Added review for {product.title}")

        self.stdout.write(
            self.style.SUCCESS(
                f'Successfully created {Category.objects.count()} categories '
                f'and {Product.objects.count()} products with images!'
            )
        )

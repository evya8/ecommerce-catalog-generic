from django.core.management.base import BaseCommand
from django.utils.text import slugify
from products.models import Category, Product
from decimal import Decimal


class Command(BaseCommand):
    help = 'Populate the database with sample products and categories'

    def handle(self, *args, **options):
        self.stdout.write('Creating sample categories and products...')

        # Create categories
        categories_data = [
            {
                'name': 'Electronics',
                'description': 'Latest electronic gadgets and devices'
            },
            {
                'name': 'Clothing',
                'description': 'Fashion and apparel for all seasons'
            },
            {
                'name': 'Books',
                'description': 'Wide selection of books across all genres'
            },
            {
                'name': 'Home & Garden',
                'description': 'Everything for your home and garden'
            },
            {
                'name': 'Sports',
                'description': 'Sports equipment and outdoor gear'
            }
        ]

        categories = {}
        for cat_data in categories_data:
            category, created = Category.objects.get_or_create(
                name=cat_data['name'],
                defaults={
                    'description': cat_data['description'],
                    'slug': slugify(cat_data['name'])
                }
            )
            categories[cat_data['name']] = category
            if created:
                self.stdout.write(f'Created category: {category.name}')

        # Create products
        products_data = [
            # Electronics
            {
                'title': 'Wireless Bluetooth Headphones',
                'description': 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
                'price': Decimal('99.99'),
                'category': 'Electronics',
                'stock': 50
            },
            {
                'title': 'Smartphone 128GB',
                'description': 'Latest smartphone with advanced camera, fast processor, and long-lasting battery.',
                'price': Decimal('699.99'),
                'category': 'Electronics',
                'stock': 25
            },
            {
                'title': 'Laptop Computer',
                'description': 'Powerful laptop perfect for work and gaming with 16GB RAM and SSD storage.',
                'price': Decimal('1299.99'),
                'category': 'Electronics',
                'stock': 15
            },
            {
                'title': 'Wireless Mouse',
                'description': 'Ergonomic wireless mouse with precision tracking and long battery life.',
                'price': Decimal('29.99'),
                'category': 'Electronics',
                'stock': 100
            },

            # Clothing
            {
                'title': 'Cotton T-Shirt',
                'description': 'Comfortable 100% cotton t-shirt available in multiple colors and sizes.',
                'price': Decimal('19.99'),
                'category': 'Clothing',
                'stock': 200
            },
            {
                'title': 'Denim Jeans',
                'description': 'Classic fit denim jeans made from premium denim fabric.',
                'price': Decimal('59.99'),
                'category': 'Clothing',
                'stock': 75
            },
            {
                'title': 'Winter Jacket',
                'description': 'Warm and stylish winter jacket with waterproof exterior.',
                'price': Decimal('129.99'),
                'category': 'Clothing',
                'stock': 30
            },
            {
                'title': 'Running Shoes',
                'description': 'Lightweight running shoes with advanced cushioning technology.',
                'price': Decimal('89.99'),
                'category': 'Clothing',
                'stock': 60
            },

            # Books
            {
                'title': 'Python Programming Guide',
                'description': 'Comprehensive guide to Python programming for beginners and experts.',
                'price': Decimal('39.99'),
                'category': 'Books',
                'stock': 80
            },
            {
                'title': 'Science Fiction Novel',
                'description': 'Bestselling science fiction novel that will take you to another world.',
                'price': Decimal('14.99'),
                'category': 'Books',
                'stock': 120
            },
            {
                'title': 'Cookbook Collection',
                'description': 'Collection of delicious recipes from around the world.',
                'price': Decimal('24.99'),
                'category': 'Books',
                'stock': 45
            },

            # Home & Garden
            {
                'title': 'Coffee Maker',
                'description': 'Programmable coffee maker with built-in grinder and thermal carafe.',
                'price': Decimal('149.99'),
                'category': 'Home & Garden',
                'stock': 35
            },
            {
                'title': 'Plant Pot Set',
                'description': 'Set of decorative ceramic plant pots perfect for indoor plants.',
                'price': Decimal('34.99'),
                'category': 'Home & Garden',
                'stock': 90
            },
            {
                'title': 'LED Desk Lamp',
                'description': 'Adjustable LED desk lamp with multiple brightness settings.',
                'price': Decimal('49.99'),
                'category': 'Home & Garden',
                'stock': 70
            },

            # Sports
            {
                'title': 'Yoga Mat',
                'description': 'Non-slip yoga mat perfect for all types of yoga and fitness exercises.',
                'price': Decimal('29.99'),
                'category': 'Sports',
                'stock': 85
            },
            {
                'title': 'Basketball',
                'description': 'Official size basketball with excellent grip and durability.',
                'price': Decimal('24.99'),
                'category': 'Sports',
                'stock': 40
            },
            {
                'title': 'Fitness Tracker',
                'description': 'Smart fitness tracker with heart rate monitor and GPS.',
                'price': Decimal('79.99'),
                'category': 'Sports',
                'stock': 55
            }
        ]

        for product_data in products_data:
            category = categories[product_data['category']]
            product, created = Product.objects.get_or_create(
                title=product_data['title'],
                defaults={
                    'description': product_data['description'],
                    'price': product_data['price'],
                    'category': category,
                    'stock': product_data['stock'],
                    'is_active': True
                }
            )
            if created:
                self.stdout.write(f'Created product: {product.title}')

        self.stdout.write(
            self.style.SUCCESS(
                f'Successfully created {len(categories_data)} categories and {len(products_data)} products!'
            )
        )

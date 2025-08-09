# E-commerce Product Catalog

A full-stack e-commerce application built with Django REST Framework and React. This project demonstrates a complete product catalog with shopping cart functionality, user authentication, order management, and product reviews.

## 🚀 Features

### Backend (Django + DRF)
- **Product Management**: CRUD operations for products with categories, images, and stock management
- **User Authentication**: JWT-based authentication with user registration and login
- **Shopping Cart**: Persistent cart functionality tied to user accounts
- **Order Management**: Complete order lifecycle from cart to delivery
- **Product Reviews**: Authenticated users can review products with ratings and comments
- **Advanced Filtering**: Search, filter by category, price range, and sort products
- **Django Admin**: Full admin interface for managing products, categories, orders, and users
- **Image Upload**: Product image handling with Django's media system
- **Pagination**: API pagination for efficient data loading

### Frontend (React)
- **Responsive Design**: Mobile-first design that works on all devices
- **Product Catalog**: Grid view with search, filters, and sorting
- **Product Details**: Detailed product pages with reviews and ratings
- **Shopping Cart**: Add/remove items, update quantities, persistent storage
- **User Authentication**: Login, registration, and profile management
- **Protected Routes**: Secure pages that require authentication
- **Order History**: View past orders with detailed information
- **Checkout Process**: Complete order placement with shipping information
- **State Management**: Context API for cart and authentication state

## 🛠️ Tech Stack

### Backend
- **Django 4.2.7**: Python web framework
- **Django REST Framework**: API development
- **Django CORS Headers**: Handle cross-origin requests
- **Simple JWT**: JWT authentication
- **Pillow**: Image processing
- **Django Filter**: Advanced filtering capabilities
- **SQLite**: Default database (easily configurable for PostgreSQL)

### Frontend
- **React 18**: JavaScript library for building user interfaces
- **React Router DOM**: Client-side routing
- **Axios**: HTTP client for API requests
- **CSS3**: Custom styling with responsive design
- **Context API**: State management

## 📁 Project Structure

```
ecommerce-catalog/
├── backend/
│   ├── ecommerce/           # Django project settings
│   ├── products/            # Product and category models
│   ├── accounts/            # User authentication and profiles
│   ├── cart/               # Shopping cart functionality
│   ├── orders/             # Order management
│   ├── media/              # Uploaded images
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React Context providers
│   │   ├── services/       # API service functions
│   │   ├── utils/          # Helper functions
│   │   └── App.js
│   └── package.json
└── README.md
```

## 🚦 Getting Started

### Prerequisites
- Python 3.8+
- Node.js 14+
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```
   
   **Note:** For production with PostgreSQL, use:
   ```bash
   pip install -r requirements-prod.txt
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env file with your settings if needed
   ```

5. **Run migrations**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

6. **Create superuser**
   ```bash
   python manage.py createsuperuser
   ```

7. **Load sample data (optional)**
   ```bash
   python manage.py loaddata fixtures/sample_data.json
   ```

8. **Start development server**
   ```bash
   python manage.py runserver
   ```

   The API will be available at `http://localhost:8000/`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

   The React app will be available at `http://localhost:3000/`

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# Database (optional - defaults to SQLite)
# For PostgreSQL, uncomment and configure:
# DATABASE_URL=postgresql://username:password@localhost:5432/ecommerce_db

# Email settings (optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password
```

### Database Options

**Development (SQLite - Default):**
- No additional setup required
- Uses `db.sqlite3` file in the backend directory
- Perfect for development and testing

**Production (PostgreSQL):**
1. Install PostgreSQL on your system
2. Install production requirements: `pip install -r requirements-prod.txt`
3. Create a PostgreSQL database
4. Update the `DATABASE_URL` in your `.env` file

### Frontend Configuration

The frontend automatically proxies API requests to `http://localhost:8000` in development. For production, update the API URL in `src/services/api.js`.

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - User login
- `POST /api/auth/logout/` - User logout
- `GET /api/auth/profile/` - Get user profile
- `PUT /api/auth/profile/` - Update user profile
- `POST /api/auth/change-password/` - Change password

### Products
- `GET /api/products/products/` - List products with filtering
- `GET /api/products/products/{id}/` - Get product details
- `POST /api/products/products/{id}/add_review/` - Add product review
- `GET /api/products/categories/` - List categories

### Cart
- `GET /api/cart/` - Get user's cart
- `POST /api/cart/add/` - Add item to cart
- `PUT /api/cart/items/{id}/` - Update cart item quantity
- `DELETE /api/cart/items/{id}/` - Remove item from cart
- `DELETE /api/cart/clear/` - Clear entire cart

### Orders
- `GET /api/orders/` - List user's orders
- `POST /api/orders/` - Create new order
- `GET /api/orders/{id}/` - Get order details
- `POST /api/orders/{id}/cancel/` - Cancel order

## 🔍 Key Features Explained

### Product Management
- Products have categories, images, stock tracking, and pricing
- Django admin interface for easy product management
- Image upload and serving functionality
- Stock validation during cart operations

### Shopping Cart
- Persistent cart tied to user accounts
- Real-time stock validation
- Quantity updates with stock checking
- Cart persists across sessions

### Authentication & Authorization
- JWT-based authentication
- Protected routes in React
- User profiles with shipping information
- Permission-based access to features

### Order Processing
- Complete order workflow from cart to delivery
- Order status tracking (pending, confirmed, shipped, delivered, cancelled)
- Order history with detailed information
- Automatic stock reduction on order placement

### Search & Filtering
- Full-text search across product titles and descriptions
- Filter by category, price range, and availability
- Sort by price, name, and date
- Pagination for efficient loading

## 🎨 UI/UX Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern Interface**: Clean, professional design
- **Interactive Elements**: Hover effects, smooth transitions
- **Loading States**: Visual feedback during operations
- **Error Handling**: User-friendly error messages
- **Accessibility**: Keyboard navigation and screen reader support

## 🚀 Deployment

### Backend Deployment
1. Set `DEBUG=False` in production
2. Configure proper database (PostgreSQL recommended)
3. Set up media file serving (AWS S3, Cloudinary, etc.)
4. Use WSGI server like Gunicorn
5. Configure reverse proxy (Nginx)

### Frontend Deployment
1. Build production bundle: `npm run build`
2. Serve static files with web server
3. Update API URL for production environment

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Django REST Framework documentation
- React documentation
- Bootstrap for design inspiration
- FakeStore API for inspiration

## 📞 Support

If you have any questions or run into issues, please:
1. Check the documentation
2. Search existing issues
3. Create a new issue with detailed information

---

**Happy coding! 🎉**

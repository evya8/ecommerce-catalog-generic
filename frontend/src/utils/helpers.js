export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const truncateText = (text, maxLength = 150) => {
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength) + '...';
};

export const getImageUrl = (imagePath) => {
  if (!imagePath) return getPlaceholderImage();
  if (imagePath.startsWith('http')) return imagePath;
  return `${process.env.REACT_APP_API_URL || 'http://localhost:8000'}${imagePath}`;
};

// Generate a placeholder image using a data URL to avoid 404 errors
export const getPlaceholderImage = (width = 300, height = 300, text = 'No Image') => {
  // Create a simple SVG placeholder
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#f0f0f0"/>
      <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="16" fill="#999" text-anchor="middle" dy=".3em">${text}</text>
    </svg>
  `;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 8;
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Suppress console errors for image loading to prevent spam
export const suppressImageErrors = () => {
  const originalError = console.error;
  console.error = (...args) => {
    // Check if it's an image loading error
    const errorMessage = args.join(' ');
    if (
      errorMessage.includes('Failed to load resource') ||
      errorMessage.includes('404') ||
      errorMessage.includes('image') ||
      (errorMessage.includes('GET') && errorMessage.includes('net::ERR'))
    ) {
      // Suppress these specific errors
      return;
    }
    // Let other errors through
    originalError.apply(console, args);
  };
};

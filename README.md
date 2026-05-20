# BookSell - Online Book Store

A modern, interactive online bookstore website where users can browse, search, and purchase books with real-time cart management.

## Features

### 📚 Core Features
- **Book Catalog** - Display 12+ books with titles, authors, descriptions, and prices
- **Product Search** - Search books by title or author name
- **Category Filter** - Filter books by categories (Fiction, Science, Business, History)
- **Shopping Cart** - Add/remove books from cart with quantity management
- **Checkout** - Complete purchase workflow
- **Responsive Design** - Works on desktop, tablet, and mobile devices

### 🎨 Design Elements
- **Red Color Theme** - Modern red gradient headers and interactive elements
- **Smooth Animations** - Hover effects and transition animations
- **User-Friendly Interface** - Intuitive navigation and clear pricing
- **Sticky Header** - Navigation always accessible while scrolling
- **Mobile Optimized** - Fully responsive layout

### 💾 Data Persistence
- **Local Storage** - Shopping cart saves automatically to browser
- **Cart Recovery** - Cart persists even after page refresh

## File Structure

```
BookSell/
│
├── index.html       # Main HTML structure
├── styles.css       # CSS styling and layout
├── script.js        # JavaScript functionality
└── README.md        # This file
```

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required

### Installation
1. Download or clone the project files
2. Place all files in the same directory
3. Open `index.html` in your web browser

### Using Live Server (VS Code)
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html` and select "Open with Live Server"
3. The website will open in your default browser with hot-reload

## How to Use

### Browse Books
1. View the complete book collection on the homepage
2. Each book card displays title, author, category, description, and price

### Search & Filter
- Use the **search box** to find books by title or author
- Use the **category dropdown** to filter by genre
- Combine both filters for refined results

### Shopping Cart
1. Click **"Add to Cart"** on any book
2. Click the **cart icon (🛒)** in the header to view your cart
3. Review items and total price
4. Click **"Remove"** to delete items from cart
5. Click **"Checkout"** to complete your purchase

### Cart Persistence
- Your cart is automatically saved to your browser
- Reopen the website and your items will still be there

## Customization

### Adding More Books
Edit the `books` array in `script.js`:

```javascript
const books = [
    {
        id: 1,
        title: 'Book Title',
        author: 'Author Name',
        price: 19.99,
        category: 'Category',
        description: 'Book description',
        icon: '📖'
    },
    // Add more books here
];
```

### Changing Colors
Edit color values in `styles.css`:
- Primary Red: `#ff6b6b`
- Dark Red: `#ee5a52`
- Text: `#333`
- Background: `#f8f9fa`

### Modifying Prices
Simply change the `price` value for each book in the `books` array.

## Technologies Used

- **HTML5** - Structure and semantic markup
- **CSS3** - Styling, gradients, and responsive layout
- **JavaScript (ES6)** - Interactivity and state management
- **Local Storage API** - Cart data persistence

## Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## Features Explained

### Search Functionality
- Real-time filtering as you type
- Searches both book titles and author names
- Case-insensitive matching

### Cart Management
- Supports multiple quantities of same book
- Automatic total calculation
- Items persist across browser sessions
- Removes item or clears entire cart

### Responsive Design
- Desktop: 4 books per row
- Tablet: 2-3 books per row
- Mobile: 1 book per row
- Touch-friendly buttons and navigation

## Future Enhancements

Potential features for future versions:
- User authentication and accounts
- Payment gateway integration
- Book reviews and ratings
- Wishlist functionality
- Admin dashboard for managing inventory
- Backend database for dynamic book management
- Order history tracking
- Email confirmation for purchases

## License

This project is free to use and modify for personal or commercial purposes.

## Support

For issues or questions:
1. Check that all three files (HTML, CSS, JS) are in the same directory
2. Clear browser cache if styles don't update
3. Check browser console (F12) for any error messages
4. Ensure JavaScript is enabled in your browser

## Version

**Version:** 1.0  
**Last Updated:** May 2026  
**Created for:** BookSell Online Store

---

Enjoy your online bookstore! 📚

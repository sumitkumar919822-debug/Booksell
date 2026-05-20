// Sample Books Data
const books = [
    {
        id: 1,
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        price: 12.99,
        category: 'Fiction',
        description: 'A classic American novel of wealth and love.',
        icon: '📖'
    },
    {
        id: 2,
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        price: 14.99,
        category: 'Fiction',
        description: 'A gripping tale of racial injustice and childhood innocence.',
        icon: '📕'
    },
    {
        id: 3,
        title: 'A Brief History of Time',
        author: 'Stephen Hawking',
        price: 18.99,
        category: 'Science',
        description: 'Exploring the mysteries of the universe and black holes.',
        icon: '📙'
    },
    {
        id: 4,
        title: '1984',
        author: 'George Orwell',
        price: 13.99,
        category: 'Fiction',
        description: 'A dystopian novel about totalitarianism and surveillance.',
        icon: '📗'
    },
    {
        id: 5,
        title: 'Sapiens',
        author: 'Yuval Noah Harari',
        price: 18.99,
        category: 'History',
        description: 'A brief history of humankind from the Stone Age to modern times.',
        icon: '📘'
    },
    {
        id: 6,
        title: 'Good to Great',
        author: 'Jim Collins',
        price: 16.99,
        category: 'Business',
        description: 'Why some companies make the leap and others don\'t.',
        icon: '📓'
    },
    {
        id: 7,
        title: 'The Selfish Gene',
        author: 'Richard Dawkins',
        price: 15.99,
        category: 'Science',
        description: 'A revolutionary look at evolution and natural selection.',
        icon: '📕'
    },
    {
        id: 8,
        title: 'Thinking, Fast and Slow',
        author: 'Daniel Kahneman',
        price: 17.99,
        category: 'Business',
        description: 'Understanding decision-making and cognitive biases.',
        icon: '📖'
    },
    {
        id: 9,
        title: 'The Origin of Species',
        author: 'Charles Darwin',
        price: 14.99,
        category: 'Science',
        description: 'The foundation of evolutionary biology.',
        icon: '📙'
    },
    {
        id: 10,
        title: 'Napoleon: A Life',
        author: 'Andrew Roberts',
        price: 22.99,
        category: 'History',
        description: 'A comprehensive biography of the French military leader.',
        icon: '📗'
    },
    {
        id: 11,
        title: 'The Lean Startup',
        author: 'Eric Ries',
        price: 15.99,
        category: 'Business',
        description: 'How modern entrepreneurs use continuous innovation.',
        icon: '📘'
    },
    {
        id: 12,
        title: 'Pride and Prejudice',
        author: 'Jane Austen',
        price: 11.99,
        category: 'Fiction',
        description: 'A romantic novel of love and social expectations.',
        icon: '📓'
    }
];

// Cart
let cart = [];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    displayBooks(books);
    setupEventListeners();
    loadCart();
});

// Setup Event Listeners
function setupEventListeners() {
    const searchBox = document.getElementById('search');
    const categoryFilter = document.getElementById('category');
    const cartIcon = document.querySelector('.cart-icon');

    searchBox.addEventListener('input', filterBooks);
    categoryFilter.addEventListener('change', filterBooks);
    cartIcon.addEventListener('click', openCart);
}

// Display Books
function displayBooks(booksToDisplay) {
    const grid = document.getElementById('books-grid');
    grid.innerHTML = '';

    if (booksToDisplay.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No books found.</p>';
        return;
    }

    booksToDisplay.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.innerHTML = `
            <div class="book-image">${book.icon}</div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">by ${book.author}</p>
                <span class="book-category">${book.category}</span>
                <p class="book-description">${book.description}</p>
                <div class="book-footer">
                    <span class="book-price">$${book.price.toFixed(2)}</span>
                    <button class="btn-add-to-cart" onclick="addToCart(${book.id})">Add to Cart</button>
                </div>
            </div>
        `;
        grid.appendChild(bookCard);
    });
}

// Filter Books
function filterBooks() {
    const searchTerm = document.getElementById('search').value.toLowerCase();
    const category = document.getElementById('category').value;

    const filtered = books.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(searchTerm) || 
                            book.author.toLowerCase().includes(searchTerm);
        const matchesCategory = category === '' || book.category === category;
        return matchesSearch && matchesCategory;
    });

    displayBooks(filtered);
}

// Add to Cart
function addToCart(bookId) {
    const book = books.find(b => b.id === bookId);
    const existingItem = cart.find(item => item.id === bookId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...book, quantity: 1 });
    }

    saveCart();
    updateCartCount();
    showNotification(`${book.title} added to cart!`);
}

// Remove from Cart
function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    saveCart();
    updateCartCount();
    displayCart();
}

// Update Cart Count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = totalItems;
}

// Display Cart
function displayCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty.</p>';
        document.getElementById('total-price').textContent = '0.00';
        return;
    }

    let total = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="item-details">
                <div class="item-title">${item.title}</div>
                <div class="item-price">$${item.price.toFixed(2)} x ${item.quantity} = $${itemTotal.toFixed(2)}</div>
            </div>
            <button class="btn-remove" onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartItems.appendChild(cartItem);
    });

    document.getElementById('total-price').textContent = total.toFixed(2);
}

// Open Cart
function openCart() {
    displayCart();
    document.getElementById('cart-modal').classList.add('active');
}

// Close Cart
function closeCart() {
    document.getElementById('cart-modal').classList.remove('active');
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Order placed successfully!\nTotal: $${total.toFixed(2)}\nThank you for your purchase!`);
    cart = [];
    saveCart();
    updateCartCount();
    closeCart();
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('bookSellCart', JSON.stringify(cart));
}

// Load Cart from LocalStorage
function loadCart() {
    const savedCart = localStorage.getItem('bookSellCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ff6b6b;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        z-index: 1001;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Close cart when clicking outside
document.addEventListener('click', function(event) {
    const modal = document.getElementById('cart-modal');
    if (event.target === modal) {
        closeCart();
    }
});

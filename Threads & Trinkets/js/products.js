// Products page functionality
let currentCategory = 'all';
let currentSubcategory = 'all';

document.addEventListener('DOMContentLoaded', () => {
    const cart = new ShoppingCart();
    
    // Check URL for category and subcategory parameters
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    const subcategoryParam = urlParams.get('subcategory');
    
    if (categoryParam) {
        currentCategory = categoryParam;
        document.querySelector(`[data-category="${categoryParam}"]`)?.classList.add('active');
        document.querySelector('[data-category="all"]')?.classList.remove('active');
    }
    
    if (subcategoryParam) {
        currentSubcategory = subcategoryParam;
    }
    
    displayProducts(currentCategory, currentSubcategory);
    setupFilters();
    setupSubcategoryFilters();
    checkUserStatus();
});

function displayProducts(category = 'all', subcategory = 'all') {
    const container = document.getElementById('productsGrid');
    let filteredProducts = products;
    
    // Filter by category
    if (category !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === category);
    }
    
    // Filter by subcategory
    if (subcategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.subcategory === subcategory);
    }
    
    if (filteredProducts.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <h3>No products found</h3>
                <p>Try selecting a different category or subcategory.</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filteredProducts.map(product => `
        <div class="product-card" onclick="viewProduct(${product.id})">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-card-content">
                <h3>${product.name}</h3>
                <div class="price">₹${product.price.toLocaleString('en-IN')}</div>
                <button class="btn btn-primary" onclick="event.stopPropagation(); quickAddToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const category = button.getAttribute('data-category');
            currentCategory = category;
            currentSubcategory = 'all'; // Reset subcategory when changing main category
            
            // Update subcategory filters
            updateSubcategoryFilters(category);
            displayProducts(category, 'all');
        });
    });
}

function updateSubcategoryFilters(category) {
    const subcategoryContainer = document.getElementById('subcategoryFilters');
    
    if (!subcategoryContainer) return;
    
    if (category === 'all') {
        subcategoryContainer.style.display = 'none';
        return;
    }
    
    subcategoryContainer.style.display = 'grid';
    
    const categoryData = categories[category];
    if (!categoryData) return;
    
    // Get subcategory images
    const subcategoryImages = getSubcategoryImages(category);
    
    subcategoryContainer.innerHTML = `
        <div class="subcategory-card active" data-subcategory="all">
            <div class="subcategory-card-image">
                <img src="${subcategoryImages.all}" alt="All ${categoryData.name}">
            </div>
            <div class="subcategory-card-title">All ${categoryData.name}</div>
        </div>
        ${categoryData.subcategories.map(sub => `
            <div class="subcategory-card" data-subcategory="${sub}">
                <div class="subcategory-card-image">
                    <img src="${subcategoryImages[sub] || subcategoryImages.default}" alt="${sub}">
                </div>
                <div class="subcategory-card-title">${sub.charAt(0).toUpperCase() + sub.slice(1)}</div>
            </div>
        `).join('')}
    `;
    
    setupSubcategoryFilters();
}

function getSubcategoryImages(category) {
    const images = {
        men: {
            all: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=300&q=80',
            shirts: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=300&q=80',
            't-shirts': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&q=80',
            pants: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=300&q=80',
            jeans: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&q=80',
            jackets: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&q=80',
            suits: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&q=80',
            default: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=300&q=80'
        },
        women: {
            all: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&q=80',
            sarees: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&q=80',
            tops: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=300&q=80',
            fancy: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=300&q=80',
            leggings: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=300&q=80',
            dresses: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=300&q=80',
            blouses: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=300&q=80',
            default: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&q=80'
        },
        boys: {
            all: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=300&q=80',
            't-shirts': 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=300&q=80',
            shirts: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=300&q=80',
            jeans: 'https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=300&q=80',
            shorts: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=300&q=80',
            jackets: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=300&q=80',
            default: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=300&q=80'
        },
        girls: {
            all: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=300&q=80',
            dresses: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=300&q=80',
            tops: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&q=80',
            skirts: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=300&q=80',
            jeans: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&q=80',
            leggings: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80',
            default: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=300&q=80'
        },
        accessories: {
            all: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=300&q=80',
            bags: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300&q=80',
            watches: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80',
            jewelry: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&q=80',
            belts: 'https://images.unsplash.com/photo-1624222247344-550fb60583bb?w=300&q=80',
            sunglasses: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300&q=80',
            default: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=300&q=80'
        }
    };
    
    return images[category] || images.men;
}

function setupSubcategoryFilters() {
    const subcategoryCards = document.querySelectorAll('.subcategory-card');
    
    subcategoryCards.forEach(card => {
        card.addEventListener('click', () => {
            subcategoryCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            
            const subcategory = card.getAttribute('data-subcategory');
            currentSubcategory = subcategory;
            displayProducts(currentCategory, subcategory);
        });
    });
}

function viewProduct(id) {
    window.location.href = `product-detail.html?id=${id}`;
}

function quickAddToCart(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        const cart = new ShoppingCart();
        cart.addItem(product);
    }
}

function checkUserStatus() {
    const user = localStorage.getItem('currentUser');
    const userIcon = document.getElementById('userIcon');
    
    if (user && userIcon) {
        const userData = JSON.parse(user);
        userIcon.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
            </svg>
        `;
        userIcon.title = userData.name;
    }
}

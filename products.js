const products = [
    { id: 1, name: "Product 1", price: 10, image: "img/product1.jpg" },
    { id: 2, name: "Product 2", price: 15, image: "img/product1.jpg" },
    { id: 3, name: "Product 3", price: 20, image: "img/product1.jpg" },
    { id: 4, name: "Product 4", price: 25, image: "img/product1.jpg" },
    { id: 5, name: "Product 5", price: 50, image: "img/product1.jpg" }
];

const productList = document.querySelector('.product-list');


products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>Price: $${product.price}</p>
        <input type="number" min="1" value="1" class="quantity">
        <button>Add to Cart</button>
    `;
    
    const btn = card.querySelector('button');
    const qtyInput = card.querySelector('.quantity');

    btn.addEventListener('click', () => addToCart(product, parseInt(qtyInput.value)));
    productList.appendChild(card);
});

function addToCart(product, quantity) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    let existingProduct = cart.find(item => item.id === product.id);
    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        product.quantity = quantity;
        cart.push(product);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
}

const searchInput = document.getElementById('search');
const sortSelect = document.getElementById('sort');

function renderProducts(filteredProducts) {
    productList.innerHTML = '';
    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Price: $${product.price}</p>
            <input type="number" min="1" value="1" class="quantity">
            <button>Add to Cart</button>
        `;
        const btn = card.querySelector('button');
        const qtyInput = card.querySelector('.quantity');
        btn.addEventListener('click', () => addToCart(product, parseInt(qtyInput.value)));
        productList.appendChild(card);
    });
}

// শুরুতে সব products দেখানো
renderProducts(products);

// Search functionality
searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(query));
    renderProducts(filtered);
});

// Sort functionality
sortSelect.addEventListener('change', () => {
    let sorted = [...products];
    if(sortSelect.value === 'low-high') {
        sorted.sort((a,b) => a.price - b.price);
    } else if(sortSelect.value === 'high-low') {
        sorted.sort((a,b) => b.price - a.price);
    }
    renderProducts(sorted);
});

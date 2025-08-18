const products = [
    {
        id: 1,
        name: 'Mathematics',
        code: 'MATH101',
        semester: '1st',
        price: 10,
        image: 'img/book1.jpg',
    },
    {
        id: 2,
        name: 'Physics',
        code: 'PHY101',
        semester: '1st',
        price: 15,
        image: 'img/book1.jpg',
    },
    {
        id: 3,
        name: 'Chemistry',
        code: 'CHEM101',
        semester: '1st',
        price: 20,
        image: 'img/book1.jpg',
    },
    {
        id: 4,
        name: 'Biology',
        code: 'BIO101',
        semester: '2nd',
        price: 25,
        image: 'img/book1.jpg',
    },
    {
        id: 5,
        name: 'English',
        code: 'ENG101',
        semester: '1st',
        price: 12,
        image: 'img/book1.jpg',
    },
];

const productList = document.querySelector('.product-list');
const searchInput = document.getElementById('search');
const sortSelect = document.getElementById('sort');

// Function to render product cards
function renderProducts(list) {
    productList.innerHTML = '';
    list.forEach((product) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Subject Code: ${product.code}</p>
            <p>Semester: ${product.semester}</p>
            <p class="price">Price: $${product.price}</p>
            <input type="number" min="1" value="1" class="quantity">
            <button>Add to Cart</button>
        `;

        const btn = card.querySelector('button');
        const qtyInput = card.querySelector('.quantity');

        btn.addEventListener('click', () =>
            addToCart(product, parseInt(qtyInput.value))
        );
        productList.appendChild(card);
    });
}

// Add product to cart
function addToCart(product, quantity) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingProduct = cart.find((item) => item.id === product.id);

    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        cart.push({ ...product, quantity }); // avoid mutating original product
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
}

// Initial render
renderProducts(products);

// Search functionality
searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    const filtered = products.filter((p) =>
        p.name.toLowerCase().includes(query)
    );
    renderProducts(filtered);
});

// Sort functionality
sortSelect.addEventListener('change', () => {
    let sorted = [...products];
    if (sortSelect.value === 'low-high') {
        sorted.sort((a, b) => a.price - b.price);
    } else if (sortSelect.value === 'high-low') {
        sorted.sort((a, b) => b.price - a.price);
    }
    renderProducts(sorted);
});

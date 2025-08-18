// Elements
const cartList = document.querySelector('.cart-list');
const totalEl = document.getElementById('total');
const clearBtn = document.getElementById('clear-cart');

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Display cart items
function displayCart() {
    cartList.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartList.innerHTML = '<p>Your cart is empty!</p>';
    }

    cart.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <h3>${item.name}</h3>
            <p>Price: $${item.price.toFixed(2)} x ${item.quantity}</p>
            <div>
                <button onclick="decreaseQuantity(${index})">-</button>
                <button onclick="increaseQuantity(${index})">+</button>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
        cartList.appendChild(div);

        total += item.price * item.quantity;
    });

    totalEl.textContent = `Total: $${total.toFixed(2)}`;
}

// Increase quantity
function increaseQuantity(index) {
    cart[index].quantity += 1;
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
}

// Decrease quantity
function decreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    } else {
        cart.splice(index, 1);
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
}

// Clear entire cart
clearBtn.addEventListener('click', () => {
    cart = [];
    localStorage.removeItem('cart');
    displayCart();
});

// Initial display
displayCart();

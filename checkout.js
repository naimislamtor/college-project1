const form = document.getElementById('checkout-form');
const totalEl = document.getElementById('total');

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
totalEl.textContent = `Total: $${total}`;

form.addEventListener('submit', e => {
    e.preventDefault();
    alert('Order placed successfully!');
    cart = [];
    localStorage.removeItem('cart');
    window.location.href = 'index.html';
});
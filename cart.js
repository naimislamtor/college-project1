const cartList = document.querySelector('.cart-list');
const totalEl = document.getElementById('total');
const clearBtn = document.getElementById('clear-cart');
const couponInput = document.getElementById('coupon-code');
const applyBtn = document.getElementById('apply-coupon');
const discountMsg = document.getElementById('discount-msg');

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let discount = 0; // percentage

// Display cart items (একবারই ডিফাইন করা)
function displayCart() {
    cartList.innerHTML = '';
    let total = 0;
    cart.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <h3>${item.name}</h3>
            <p>Price: $${item.price} x ${item.quantity}</p>
            <div>
                <button onclick="decreaseQuantity(${index})">-</button>
                <button onclick="increaseQuantity(${index})">+</button>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
        cartList.appendChild(div);
        total += item.price * item.quantity;
    });

    let discountedTotal = total - (total * discount / 100);
    totalEl.textContent = `Total: $${discountedTotal.toFixed(2)}`;
}

// Increase quantity
function increaseQuantity(index) {
    cart[index].quantity += 1;
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
}

// Decrease quantity
function decreaseQuantity(index) {
    if(cart[index].quantity > 1) {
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
    discount = 0;
    discountMsg.textContent = '';
    displayCart();
});

// Coupon Apply
applyBtn.addEventListener('click', () => {
    const code = couponInput.value.trim().toUpperCase();
    if(code === 'DISCOUNT10') {
        discount = 10;
        discountMsg.textContent = '10% discount applied!';
    } else if(code === 'SAVE20') {
        discount = 20;
        discountMsg.textContent = '20% discount applied!';
    } else {
        discount = 0;
        discountMsg.textContent = 'Invalid coupon code';
    }
    displayCart();
});

// প্রথমবার পেজ লোড হলে কার্ড দেখানো
displayCart();

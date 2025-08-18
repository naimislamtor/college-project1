// Elements
const form = document.getElementById('checkout-form');
const totalEl = document.getElementById('total');
const couponInput = document.getElementById('coupon-code');
const applyBtn = document.getElementById('apply-coupon');
const discountMsg = document.getElementById('discount-msg');

// Load cart & discount from localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let discount = parseFloat(localStorage.getItem('discount')) || 0;

// Function to calculate and display total
function updateTotal() {
    let total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    let discountedTotal = total - (total * discount) / 100;
    totalEl.textContent = `Total: $${discountedTotal.toFixed(2)}`;
    return { total, discountedTotal };
}

// Initial display
updateTotal();
if (discount > 0) {
    discountMsg.textContent = `${discount}% discount applied!`;
}

// Apply coupon
applyBtn.addEventListener('click', (e) => {
    e.preventDefault(); // prevent form submit on button click

    const code = couponInput.value.trim().toUpperCase();
    if (code === 'DISCOUNT10') {
        discount = 10;
        discountMsg.textContent = '10% discount applied!';
    } else if (code === 'SAVE20') {
        discount = 20;
        discountMsg.textContent = '20% discount applied!';
    } else {
        discount = 0;
        discountMsg.textContent = 'Invalid coupon code';
    }
    localStorage.setItem('discount', discount);
    updateTotal();
});

// Checkout submit
form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (cart.length === 0) {
        alert('Cart is empty!');
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Header
    doc.setFontSize(22);
    doc.text('Book Shop Invoice', 20, 20);

    // Date
    const date = new Date();
    doc.setFontSize(12);
    doc.text(
        `Date: ${date.toLocaleDateString()} ${date.toLocaleTimeString()}`,
        20,
        30
    );

    // Table header
    let y = 40;
    doc.setFontSize(12);
    doc.text('Item', 20, y);
    doc.text('Price', 100, y);
    doc.text('Qty', 140, y);
    doc.text('Subtotal', 170, y);
    y += 5;
    doc.setLineWidth(0.5);
    doc.line(20, y, 190, y);
    y += 5;

    // Table rows
    let total = 0;
    cart.forEach((item) => {
        const subtotal = item.price * item.quantity;
        doc.text(item.name, 20, y);
        doc.text(`$${item.price.toFixed(2)}`, 100, y);
        doc.text(`${item.quantity}`, 140, y);
        doc.text(`$${subtotal.toFixed(2)}`, 170, y);
        total += subtotal;
        y += 10;
    });

    // Line above total
    doc.setLineWidth(0.5);
    doc.line(20, y, 190, y);
    y += 10;

    // Discount & Final Total
    let discountedTotal = total - (total * discount) / 100;
    if (discount > 0) {
        doc.setFontSize(12);
        doc.text(
            `Discount (${discount}%): -$${((total * discount) / 100).toFixed(
                2
            )}`,
            20,
            y
        );
        y += 10;
    }

    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(`Total: $${discountedTotal.toFixed(2)}`, 150, y);

    // Save PDF
    doc.save('invoice.pdf');

    // Clear cart & discount
    localStorage.removeItem('cart');
    localStorage.removeItem('discount');

    alert('Order placed successfully!');
    window.location.href = 'index.html'; // redirect home
});


let cart = JSON.parse(localStorage.getItem("cart")) || [];

let checkoutItems = document.getElementById("checkout-items");
let total = 0;

if (cart.length === 0) {
    checkoutItems.innerHTML = "<p>Your cart is empty.</p>";
    document.getElementById("checkout-form").querySelector("button").disabled = true;
} else {

    cart.forEach(function(item) {

        total += item.price * item.quantity;

        checkoutItems.innerHTML += `
            <p>${item.name} × ${item.quantity}
            - ₹${item.price * item.quantity}</p>
        `;

    });

}

document.getElementById("checkout-total").innerHTML =
    "Total: ₹" + total;



// PLACE ORDER

document.getElementById("checkout-form").addEventListener("submit", function(e) {

    e.preventDefault();

    if (cart.length === 0) {
        return;
    }

    let order = {
        orderId: "NV" + Date.now(),
        customerName: document.getElementById("customer-name").value,
        email: document.getElementById("customer-email").value,
        phone: document.getElementById("customer-phone").value,
        address: document.getElementById("customer-address").value,
        city: document.getElementById("customer-city").value,
        pincode: document.getElementById("customer-pincode").value,
        items: cart,
        total: total,
        date: new Date().toLocaleString()
    };

    let orders = JSON.parse(localStorage.getItem("noorvaOrders")) || [];

    orders.push(order);

    localStorage.setItem("noorvaOrders", JSON.stringify(orders));

    localStorage.removeItem("cart");

    // SHOW SUCCESS MESSAGE

    let message = document.getElementById("order-message");

    message.innerHTML = `
        <div class="success-content">
            <div class="success-heart">♡</div>
            <h2>Thank You for Your Order!</h2>
            <p>Your order has been placed successfully.</p>
            <p>Your beautiful pieces are on their way.</p>
            <span>ORDER ID: ${order.orderId}</span>
            <h3>WITH LOVE, NOORVA</h3>
        </div>
    `;

    message.style.display = "block";

    document.getElementById("checkout-form").style.display = "none";

    setTimeout(function() {
        message.style.display = "none";
    }, 5000);

});

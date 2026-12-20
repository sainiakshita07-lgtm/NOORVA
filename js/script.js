


// DISPLAY PRODUCTS ON SHOP PAGE

const productList = document.getElementById("product-list");

function displayProducts() {

    if (productList) {

        let params = new URLSearchParams(window.location.search);

        let selectedCategory = params.get("category");

        let filteredProducts = products;

        if (selectedCategory) {
            filteredProducts = products.filter(function(product) {
                return product.category.toLowerCase() === selectedCategory.toLowerCase();
            });
        }

        productList.innerHTML = "";

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        filteredProducts.forEach(function(product) {

            let item = cart.find(function(p) {
                return p.id === product.id;
            });

            let quantity = item ? item.quantity : 0;

            productList.innerHTML += `
                <div class="product-card">

                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>

                    <div class="product-details">
                        <p class="product-category">${product.category}</p>
                        <h3>${product.name}</h3>
                        <h4>₹${product.price}</h4>

                        <div class="quantity-control">
                            ${
                                quantity === 0
                                ? `<button onclick="addToCart(${product.id})">ADD TO CART</button>`
                                : `
                                    <button onclick="changeQuantity(${product.id}, -1)">−</button>
                                    <span>${quantity}</span>
                                    <button onclick="changeQuantity(${product.id}, 1)">+</button>
                                `
                            }
                                                </div>

                        <button class="buy-now-btn"
                        onclick="buyNow(${product.id})">
                            BUY NOW
                        </button>

                    </div>

                </div>
            `;

        });

    }

}
displayProducts();
// BUY NOW FUNCTION

function buyNow(id) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let product = products.find(function(p) {
        return p.id === id;
    });

    let item = cart.find(function(p) {
        return p.id === id;
    });

    if (item) {
        item.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    window.location.href = "checkout.html";

}


// ADD PRODUCT TO CART

function addToCart(id) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let product = products.find(function(p) {
        return p.id === id;
    });

    cart.push({
        ...product,
        quantity: 1
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    displayProducts();

}

// DISPLAY CART

const cartItems = document.getElementById("cart-items");

if (cartItems) {
    showCart();
}

function showCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let total = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

    cartItems.innerHTML = `
        <div class="empty-cart">

            <div class="empty-cart-icon">♡</div>

            <h2>YOUR CART IS WAITING</h2>

            <p>
                Your shopping bag is feeling a little lonely.
                Discover something beautiful and add a little sparkle to your day.
            </p>

            <a href="shop.html" class="empty-cart-btn">
                EXPLORE COLLECTIONS →
            </a>

            <span class="empty-cart-note">
                BEAUTIFUL THINGS ARE JUST A CLICK AWAY
            </span>

        </div>
    `;

    return;
}
    cart.forEach(function(item) {

        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div class="cart-details">

                    <h3>${item.name}</h3>

                    <p>${item.category}</p>

                    <h4>₹${item.price}</h4>

                    <div class="quantity-control">

                        <button onclick="changeQuantity(${item.id}, -1)">−</button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${item.id}, 1)">+</button>

                    </div>

                    <button class="remove-btn"
                        onclick="removeItem(${item.id})">
                        REMOVE
                    </button>

                </div>

            </div>
        `;

    });

    document.getElementById("cart-total").innerHTML =
        "Total Amount: ₹" + total;

}


// CHANGE PRODUCT QUANTITY

function changeQuantity(id, change) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let item = cart.find(function(product) {
        return product.id === id;
    });

    if (item) {

        item.quantity += change;

        if (item.quantity <= 0) {

            cart = cart.filter(function(product) {
                return product.id !== id;
            });

        }

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    if (cartItems) {
    showCart();
}

if (productList) {
    displayProducts();
}

}


// REMOVE PRODUCT

function removeItem(id) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    localStorage.setItem("cart", JSON.stringify(cart));
    // REFRESH CART WHEN RETURNING TO CART PAGE

window.addEventListener("pageshow", function() {
    if (document.getElementById("cart-items")) {
        showCart();
    }
});

    showCart();

}

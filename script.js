
    /* ================= FOOD DATA ================= */

    const foods = [

        {
            id: 1,
            name: "Classic Cheese Burger",
            category: "burger",
            price: 149,
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80",
            description: "Juicy burger with cheese and fresh vegetables."
        },

        {
            id: 2,
            name: "Double Beef Burger",
            category: "burger",
            price: 249,
            image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80",
            description: "Double patty burger with melted cheese."
        },

        {
            id: 3,
            name: "Margherita Pizza",
            category: "pizza",
            price: 299,
            image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80",
            description: "Classic Italian pizza with tomato and basil."
        },

        {
            id: 4,
            name: "Pepperoni Pizza",
            category: "pizza",
            price: 399,
            image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=700&q=80",
            description: "Loaded pepperoni pizza with mozzarella."
        },

        {
            id: 5,
            name: "Chicken Biryani",
            category: "indian",
            price: 249,
            image: "./asset/biryani.jpg",
            description: "Aromatic basmati rice with tender chicken."
        },

        {
            id: 6,
            name: "Butter Chicken",
            category: "indian",
            price: 299,
            image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80",
            description: "Creamy and delicious Indian butter chicken."
        },

        {
            id: 7,
            name: "Chocolate Brownie",
            category: "dessert",
            price: 129,
            image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80",
            description: "Warm chocolate brownie with rich chocolate."
        },

        {
            id: 8,
            name: "Strawberry Shake",
            category: "drink",
            price: 119,
            image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=700&q=80",
            description: "Fresh strawberry milkshake with cream."
        }

    ];


    /* ================= CART ================= */

    let cart = JSON.parse(localStorage.getItem("foodcarCart")) || [];


    function saveCart() {

        localStorage.setItem(
            "foodcarCart",
            JSON.stringify(cart)
        );

    }


    function updateCartCount() {

        const count = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

        document.getElementById("cartCount").textContent = count;

    }


    /* ================= DISPLAY MENU ================= */

    function displayMenu(items = foods) {

        const grid =
            document.getElementById("menuGrid");

        grid.innerHTML = "";

        items.forEach(food => {

            grid.innerHTML += `

                <div class="food-card">

                    <img
                        class="food-image"
                        src="${food.image}"
                        alt="${food.name}"
                    >

                    <div class="food-info">

                        <h3>${food.name}</h3>

                        <p>${food.description}</p>

                        <div class="food-bottom">

                            <span class="price">
                                ₹${food.price}
                            </span>

                            <button
                                class="add-btn"
                                onclick="addToCart(${food.id})"
                            >
                                + Add
                            </button>

                        </div>

                    </div>

                </div>

            `;

        });

    }


    /* ================= FILTER ================= */

    function filterFood(category, button) {

        document
            .querySelectorAll(".category-btn")
            .forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        if (category === "all") {

            displayMenu(foods);

        } else {

            displayMenu(
                foods.filter(food =>
                    food.category === category
                )
            );

        }

    }


    /* ================= ADD CART ================= */

    function addToCart(id) {

        const food = foods.find(
            item => item.id === id
        );

        const existing =
            cart.find(item => item.id === id);

        if (existing) {

            existing.quantity++;

        } else {

            cart.push({
                ...food,
                quantity: 1
            });

        }

        saveCart();

        updateCart();

        showToast(
            `${food.name} added to cart!`
        );

    }


    /* ================= UPDATE CART ================= */

    function updateCart() {

        const container =
            document.getElementById("cartItems");

        if (cart.length === 0) {

            container.innerHTML = `
                <p style="text-align:center;color:#777">
                    Your cart is empty.
                </p>
            `;

        } else {

            container.innerHTML = "";

            cart.forEach(item => {

                container.innerHTML += `

                    <div class="cart-item">

                        <img
                            src="${item.image}"
                            alt="${item.name}"
                        >

                        <div class="cart-item-info">

                            <h4>${item.name}</h4>

                            <strong>
                                ₹${item.price}
                            </strong>

                            <div class="quantity">

                                <button
                                    onclick="changeQuantity(${item.id}, -1)"
                                >
                                    -
                                </button>

                                <span>
                                    ${item.quantity}
                                </span>

                                <button
                                    onclick="changeQuantity(${item.id}, 1)"
                                >
                                    +
                                </button>

                            </div>

                        </div>

                        <button
                            class="remove"
                            onclick="removeItem(${item.id})"
                        >
                            🗑️
                        </button>

                    </div>

                `;

            });

        }

        const total = cart.reduce(
            (sum, item) =>
                sum + item.price * item.quantity,
            0
        );

        document.getElementById(
            "cartTotal"
        ).textContent = total;

        updateCartCount();

        saveCart();

    }


    function changeQuantity(id, change) {

        const item =
            cart.find(item => item.id === id);

        if (!item) return;

        item.quantity += change;

        if (item.quantity <= 0) {

            cart =
                cart.filter(item => item.id !== id);

        }

        updateCart();

    }


    function removeItem(id) {

        cart =
            cart.filter(item => item.id !== id);

        updateCart();

        showToast("Item removed from cart");

    }


    /* ================= CART PANEL ================= */

    function openCart() {

        document
            .getElementById("cartPanel")
            .classList.add("open");

    }


    function closeCart() {

        document
            .getElementById("cartPanel")
            .classList.remove("open");

    }


    /* ================= CHECKOUT ================= */

    function checkout() {

        if (cart.length === 0) {

            showToast("Your cart is empty!");

            return;

        }

        document
            .getElementById("checkoutModal")
            .classList.add("show");

    }


    function closeCheckout() {

        document
            .getElementById("checkoutModal")
            .classList.remove("show");

    }


    function placeOrder(event) {

        event.preventDefault();

        const orderId =
            "FC" +
            Math.floor(
                100000 + Math.random() * 900000
            );

        cart = [];

        updateCart();

        closeCheckout();

        closeCart();

        showToast(
            `Order ${orderId} placed successfully! 🎉`
        );

    }


    /* ================= COUPON ================= */

    function applyCoupon() {

        const input =
            document.getElementById("couponInput");

        const code =
            input.value.trim().toUpperCase();

        if (code === "FOOD40") {

            showToast(
                "🎉 Coupon applied! You got 40% OFF."
            );

        } else {

            showToast(
                "Invalid coupon. Try FOOD40"
            );

        }

    }


    /* ================= CONTACT ================= */

    function sendMessage(event) {

        event.preventDefault();

        event.target.reset();

        showToast(
            "Message sent successfully! ❤️"
        );

    }


    /* ================= TOAST ================= */

    function showToast(message) {

        const toast =
            document.getElementById("toast");

        toast.textContent = message;

        toast.classList.add("show");

        setTimeout(() => {

            toast.classList.remove("show");

        }, 3000);

    }


    /* ================= MOBILE MENU ================= */

    document
        .getElementById("menuToggle")
        .addEventListener("click", () => {

            document
                .getElementById("navLinks")
                .classList.toggle("show");

        });


    /* ================= INITIALIZE ================= */

    displayMenu();

    updateCart();
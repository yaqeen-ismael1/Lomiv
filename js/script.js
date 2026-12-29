
// Shop Search and Filter

const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".shop-products .product-card");
const productCount = document.getElementById("productCount");
const noResults = document.getElementById("noResults");

let selectedColor = "all";

// Filter Products

function filterProducts() {

    let search = searchInput.value.toLowerCase().trim();
    let count = 0;

    for (let i = 0; i < products.length; i++) {

        let productText = products[i].textContent.toLowerCase();
        let productColor = products[i].getAttribute("data-color");

        let matchSearch = productText.includes(search);

        let matchColor = selectedColor === "all" ||
                         selectedColor === productColor;

        if (matchSearch && matchColor) {

            products[i].style.display = "";
            count++;

        } else {

            products[i].style.display = "none";

        }

    }

    productCount.textContent = "عرض " + count + " منتجات";

    if (count === 0) {

        noResults.style.display = "block";

    } else {

        noResults.style.display = "none";

    }

}

// Search Event

if (searchInput) {

    searchInput.addEventListener("input", filterProducts);

}

// Filter Button Events

for (let i = 0; i < filterButtons.length; i++) {

    filterButtons[i].addEventListener("click", function() {

        selectedColor = this.getAttribute("data-color");

        for (let j = 0; j < filterButtons.length; j++) {

            filterButtons[j].classList.remove("selected");

        }

        this.classList.add("selected");

        filterProducts();

    });

}


//  Product Details Page

// Products Data

const abayas = [

    {
        id: 1,
        name: "عباية موكا",
        english: "Mocha Abaya",
        color: "البني",
        image: "images/abayabrown.jpeg",
        price: 240
    },

    {
        id: 2,
        name: "عباية أوليف",
        english: "Olive Abaya",
        color: "الزيتي",
        image: "images/abayaolive.jpeg",
        price: 240
    },

    {
        id: 3,
        name: "عباية نيفي",
        english: "Navy Abaya",
        color: "الكحلي",
        image: "images/abayablue.jpeg",
        price: 240
    },

    {
        id: 4,
        name: "عباية كلاسيك",
        english: "Classic Abaya",
        color: "الأسود",
        image: "images/abayablack.jpeg",
        price: 240
    },

    {
        id: 5,
        name: "عباية برغندي",
        english: "Burgundy Abaya",
        color: "البرغندي",
        image: "images/abayaburgundy.jpeg",
        price: 240
    }

];

const productForm = document.getElementById("productForm");

if (productForm) {

    // Get Product ID from URL

    const params = new URLSearchParams(window.location.search);

    let productId = Number(params.get("id"));

    let selectedProduct = abayas[0];

    // Find Selected Product

    for (let i = 0; i < abayas.length; i++) {

        if (abayas[i].id === productId) {

            selectedProduct = abayas[i];

        }

    }

    // Display Product Information

    document.getElementById("detailName").textContent =
        selectedProduct.name;

    document.getElementById("detailEnglish").textContent =
        selectedProduct.english;

    document.getElementById("detailColor").textContent =
        selectedProduct.color;

    document.getElementById("detailImage").src =
        selectedProduct.image;

    document.getElementById("detailImage").alt =
        selectedProduct.name;

    document.title = "LOMIV | " + selectedProduct.name;

    // Highlight Selected Color

    const colorOptions = document.querySelectorAll(".color-option");

    colorOptions[selectedProduct.id - 1].classList.add("active-color");

    // Quantity and Total Price

    const productSize = document.getElementById("productSize");

    const productQuantity = document.getElementById("productQuantity");

    const detailTotal = document.getElementById("detailTotal");

    const cartMessage = document.getElementById("cartMessage");

    function updateProductTotal() {

        let quantity = Number(productQuantity.value);

        let total = selectedProduct.price * quantity;

        detailTotal.textContent = total + " ₪";

    }

    productQuantity.addEventListener("input", updateProductTotal);

    // Add Product to Cart

    productForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let size = productSize.value;

        let quantity = Number(productQuantity.value);

        if (size === "" || quantity < 1) {

            cartMessage.textContent =
                "يرجى اختيار المقاس والكمية.";

            return;

        }

        try {

            let cart = JSON.parse(localStorage.getItem("lomivCart")) || [];

            let found = false;

            // Check if Product Already Exists

            for (let i = 0; i < cart.length; i++) {

                if (cart[i].id === selectedProduct.id &&
                    cart[i].size === size) {

                    cart[i].quantity += quantity;

                    found = true;

                    break;

                }

            }

            // Add New Product

            if (found === false) {

                cart.push({

                    id: selectedProduct.id,
                    name: selectedProduct.name,
                    color: selectedProduct.color,
                    image: selectedProduct.image,
                    price: selectedProduct.price,
                    size: size,
                    quantity: quantity

                });

            }

            // Save Cart

            localStorage.setItem("lomivCart", JSON.stringify(cart));

            cartMessage.textContent =
                "تمت إضافة العباية إلى السلة بنجاح.";

        } catch (error) {

            cartMessage.textContent =
                "تعذر حفظ السلة، يرجى المحاولة مرة أخرى.";

        }

    });

}


// Cart and Checkout Page

const cartItems = document.getElementById("cartItems");

if (cartItems) {

    let shoppingCart = [];

    const emptyCart = document.getElementById("emptyCart");
    const cartContent = document.getElementById("cartContent");
    const deliveryArea = document.getElementById("deliveryArea");
    const paymentMethod = document.getElementById("paymentMethod");
    const paymentInfo = document.getElementById("paymentInfo");
    const checkoutForm = document.getElementById("checkoutForm");
    const orderSuccess = document.getElementById("orderSuccess");
    const cartError = document.getElementById("cartError");

    // Read products from LocalStorage

    try {
        shoppingCart = JSON.parse(
            localStorage.getItem("lomivCart")
        ) || [];
    } catch (error) {
        cartError.textContent = "تعذر قراءة السلة.";
    }

    // Save cart

    function saveShoppingCart() {

        try {
            localStorage.setItem(
                "lomivCart",
                JSON.stringify(shoppingCart)
            );

            return true;

        } catch (error) {

            cartError.textContent = "تعذر حفظ السلة.";

            return false;
        }

    }

    // Display cart products

    function displayCart() {

        cartItems.innerHTML = "";

        if (shoppingCart.length === 0) {

            emptyCart.hidden = false;
            cartContent.hidden = true;

        } else {

            emptyCart.hidden = true;
            cartContent.hidden = false;

        }

        for (let i = 0; i < shoppingCart.length; i++) {

            let item = shoppingCart[i];

            let itemTotal = item.price * item.quantity;

            cartItems.innerHTML += `

                <div class="cart-item">

                    <img src="${item.image}" alt="${item.name}">

                    <div class="cart-item-info">

                        <h3>${item.name}</h3>

                        <p>اللون: ${item.color}</p>

                        <p>المقاس: ${item.size}</p>

                        <p>سعر القطعة: ${item.price} ₪</p>

                    </div>

                    <div class="cart-item-quantity">

                        <label for="cartQty${i}">الكمية</label>

                        <br>

                        <input type="number"
                               id="cartQty${i}"
                               class="cart-quantity"
                               data-index="${i}"
                               value="${item.quantity}"
                               min="1"
                               step="1">

                    </div>

                    <div class="cart-item-price">

                        ${itemTotal} ₪

                    </div>

                    <button type="button"
                            class="remove-btn"
                            data-index="${i}">

                        حذف

                    </button>

                </div>

            `;

        }

        // Quantity buttons

        const quantityInputs =
            document.querySelectorAll(".cart-quantity");

        for (let i = 0; i < quantityInputs.length; i++) {

            quantityInputs[i].addEventListener("change", function () {

                let index = Number(
                    this.getAttribute("data-index")
                );

                let quantity = Number(this.value);

                if (!this.checkValidity() || quantity < 1) {

                    this.value = shoppingCart[index].quantity;

                    return;

                }

                shoppingCart[index].quantity = quantity;

                saveShoppingCart();

                displayCart();

            });

        }

        // Remove products

        const removeButtons =
            document.querySelectorAll(".remove-btn");

        for (let i = 0; i < removeButtons.length; i++) {

            removeButtons[i].addEventListener("click", function () {

                let index = Number(
                    this.getAttribute("data-index")
                );

                shoppingCart.splice(index, 1);

                saveShoppingCart();

                displayCart();

            });

        }

        calculateOrder();

    }

    // Calculate subtotal and delivery

    function calculateOrder() {

        let subtotal = 0;
        let count = 0;
        let delivery = 0;

        for (let i = 0; i < shoppingCart.length; i++) {

            subtotal += shoppingCart[i].price *
                        shoppingCart[i].quantity;

            count += shoppingCart[i].quantity;

        }

        if (deliveryArea.value === "gaza") {

            delivery = 10;

        } else if (deliveryArea.value === "north") {

            delivery = 15;

        } else if (deliveryArea.value === "middle") {

            delivery = 15;

        } else if (deliveryArea.value === "khan") {

            delivery = 20;

        }

        document.getElementById("cartCount").textContent = count;

        document.getElementById("cartSubtotal").textContent =
            subtotal + " ₪";

        if (deliveryArea.value === "") {

            document.getElementById("deliveryCost").textContent =
                "اختاري المنطقة";

        } else {

            document.getElementById("deliveryCost").textContent =
                delivery + " ₪";

        }

        document.getElementById("orderTotal").textContent =
            (subtotal + delivery) + " ₪";

    }

    // Update delivery cost

    deliveryArea.addEventListener("change", calculateOrder);

    // Display payment information

    paymentMethod.addEventListener("change", function () {

        if (paymentMethod.value === "") {

            paymentInfo.hidden = true;

        } else {

            paymentInfo.hidden = false;

            document.getElementById("walletName").textContent =
                paymentMethod.value;

        }

    });

    // Confirm demo order

    checkoutForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (shoppingCart.length === 0) {

            return;

        }

        try {

            localStorage.removeItem("lomivCart");

            shoppingCart = [];

            checkoutForm.reset();

            cartContent.hidden = true;

            emptyCart.hidden = true;

            paymentInfo.hidden = true;

            orderSuccess.hidden = false;

        } catch (error) {

            cartError.textContent = "تعذر تأكيد الطلب التجريبي.";

        }

    });

    displayCart();

}


// Contact Page

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let name = document.getElementById("contactName").value.trim();

        let message = document.getElementById("contactMessage").value.trim();

        let contactStatus = document.getElementById("contactStatus");

        if (name === "" || message === "") {

            contactStatus.textContent =
                "يرجى تعبئة جميع البيانات المطلوبة.";

            return;

        }

        contactStatus.textContent =
            "شكراً لكِ " + name +
            "، تم تأكيد إرسال رسالتكِ بشكل تجريبي.";

        contactForm.reset();

    });

}

// Newsletter Form

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let newsletterStatus =
            document.getElementById("newsletterStatus");

        newsletterStatus.textContent =
            "شكراً لاشتراككِ في نشرة LOMIV البريدية بشكل تجريبي.";

        newsletterForm.reset();

    });

}

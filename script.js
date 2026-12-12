let products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 50,
        image: "images/photo-1505740420928-5e560c06d30e.jpg"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 80,
        image: "images/photo-1523275335684-37898b6baf30.jpg"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 65,
        image: "images/photo-1542291026-7eec264c27ff.jpg"
    },
    {
        id: 4,
        name: "Backpack",
        price: 40,
        image: "images/photo-1553062407-98eeb64c6a62.jpg"
    },
    {
        id: 5,
        name: "Camera",
        price: 120,
        image: "images/photo-1516035069371-29a1b244cc32.jpg"
    },
    {
        id: 6,
        name: "Sunglasses",
        price: 25,
        image: "images/photo-1511499767150-a48a237f0083.jpg"
    }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let productList = document.getElementById("productList");
let searchInput = document.querySelector("#searchInput");
let cartList = document.getElementById("cartList");
let cartCount = document.getElementById("cartCount");
let totalPrice = document.getElementById("totalPrice");
let themeBtn = document.getElementById("themeBtn");
let cartBtn = document.getElementById("cartBtn");
let contactForm = document.getElementById("contactForm");
let formMessage = document.getElementById("formMessage");

cartBtn.addEventListener("click", function() {
    document.getElementById("cartSection").scrollIntoView({
        behavior: "smooth"
    });
});

function render(filteredProducts = products) {

    let fragment = document.createDocumentFragment();

    productList.textContent = "";

    filteredProducts.forEach(function(product) {

        let card = document.createElement("div");
        card.classList.add("product");
        card.dataset.id = product.id;

        let img = document.createElement("img");
        img.setAttribute("src", product.image);
        img.setAttribute("alt", product.name);

        let name = document.createElement("h3");
        name.textContent = product.name;

        let price = document.createElement("p");
        price.textContent = "$" + product.price;

        let button = document.createElement("button");
        button.textContent = "Add to Cart";
        button.classList.add("addBtn");

        card.append(img, name, price, button);

        fragment.append(card);
    });

    productList.append(fragment);

    let cards = document.querySelectorAll(".product");

    cards.forEach(function(card) {
        card.setAttribute("title", "Product Card");
    });
}

render();

searchInput.addEventListener("input", function(e) {

    let value = e.target.value.toLowerCase();

    let filteredProducts = products.filter(function(product) {
        return product.name.toLowerCase().includes(value);
    });

    render(filteredProducts);
});

searchInput.addEventListener("keydown", function(e) {

    if (e.key === "Enter") {
        searchInput.blur();
    }
});

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart() {

    cartList.querySelectorAll(".cart-item").forEach(function(item) {
        item.remove();
    });

    let total = 0;
    let count = 0;

    cart.forEach(function(item) {

        let product = products.find(function(p) {
            return p.id === item.id;
        });

        if (!product) return;

        let div = document.createElement("div");
        div.classList.add("cart-item");
        div.dataset.id = item.id;

        let name = document.createElement("span");
        name.textContent = product.name;

        let quantity = document.createElement("span");
        quantity.textContent = "Quantity: " + item.quantity;

        let price = document.createElement("span");
        price.textContent = "$" + product.price * item.quantity;

        let removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.classList.add("removeBtn");

        div.append(name, quantity, price, removeBtn);

        cartList.prepend(div);

        total += product.price * item.quantity;
        count += item.quantity;
    });

    totalPrice.textContent = total;
    cartCount.textContent = count;

    totalPrice.style.fontWeight = "bold";
}

renderCart();

productList.addEventListener("click", function(e) {

    let button = e.target.closest(".addBtn");

    if (!button) return;

    let card = button.closest(".product");

    let parent = button.parentElement;

    let name = parent.children[1].textContent;

    let price = Number(
        parent.children[1].nextElementSibling.textContent.replace("$", "")
    );

    button.setAttribute("title", name + " - $" + price);

    let id = Number(card.dataset.id);

    let item = cart.find(function(p) {
        return p.id === id;
    });

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            id: id,
            quantity: 1
        });
    }

    saveCart();
    renderCart();

    button.textContent = "Added!";
});

cartList.addEventListener("click", function(e) {

    if (e.target.classList.contains("removeBtn")) {

        let item = e.target.closest(".cart-item");

        let id = Number(item.dataset.id);

        cart = cart.filter(function(p) {
            return p.id !== id;
        });

        saveCart();
        renderCart();
    }
});

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "Light Mode";
}

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.textContent = "Light Mode";
        themeBtn.classList.add("active");

        localStorage.setItem("theme", "dark");

    } else {

        themeBtn.textContent = "Dark Mode";
        themeBtn.classList.remove("active");

        localStorage.setItem("theme", "light");
    }
});

contactForm.setAttribute("novalidate", "");

contactForm.addEventListener("submit", function(e) {

    e.preventDefault();

    let formData = new FormData(contactForm);

    let name = formData.get("name").trim();
    let email = formData.get("email").trim();
    let message = formData.get("message").trim();

    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please fill all fields";
        formMessage.style.color = "red";

        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        formMessage.textContent = "Please enter a valid email";
        formMessage.style.color = "red";

        return;
    }

    formMessage.textContent = "Message sent successfully!";
    formMessage.style.color = "green";

    contactForm.reset();
});
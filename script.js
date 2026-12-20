
// THE COZY CORNER - PRODUCT COLLECTION

const products = [
    { id: 1, name: "Cat Notebook", price: 80, image: "🐱" },
    { id: 2, name: "Pastel Gel Pen", price: 25, image: "🖊️" },
    { id: 3, name: "Bunny Keychain", price: 60, image: "🐰" },
    { id: 4, name: "Pink Scrunchie", price: 40, image: "🎀" },
    { id: 5, name: "Flower Hair Clip", price: 50, image: "🌸" },
    { id: 6, name: "Mini Teddy Plushie", price: 150, image: "🧸" },
    { id: 7, name: "Cute Sticker Pack", price: 30, image: "💌" },
    { id: 8, name: "Aesthetic Bookmark", price: 35, image: "🌷" },
    { id: 9, name: "Phone Charm", price: 90, image: "📿" },
    { id: 10, name: "Mini Photo Frame", price: 120, image: "🖼️" },
    { id: 11, name: "Heart Bracelet", price: 70, image: "💗" }
];


// DISPLAY PRODUCTS

const productGrid = document.getElementById("product-grid");

products.forEach(product => {

    const card = document.createElement("div");

    card.className = "product-card";

    card.innerHTML = `
        <div class="product-image">${product.image}</div>

        <h3>${product.name}</h3>

        <p>₹${product.price}</p>

        <button class="add-button" onclick="addToBag(${product.id})">
            Add to bag ♡
        </button>
    `;

    productGrid.appendChild(card);

});

// SHOPPING BAG

let bag = [];


// ADD PRODUCT TO BAG

function addToBag(productId) {

    const product = products.find(item => item.id === productId);

    const existingItem = bag.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        bag.push({
            ...product,
            quantity: 1
        });
    }

    updateBag();
}


// UPDATE BAG DISPLAY

function updateBag() {

    const bagItems = document.getElementById("bag-items");

    const bagCount = document.getElementById("bag-count");

    const bagTotal = document.getElementById("bag-total");

    bagItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (bag.length === 0) {
        bagItems.innerHTML = "<p>Your bag is waiting for something cute!</p>";
    }

    bag.forEach(item => {

        const amount = item.price * item.quantity;

        total += amount;
        count += item.quantity;

        bagItems.innerHTML += `
            <div class="bag-item">
                <p>${item.name} - ₹${item.price}</p>

                <button onclick="changeQuantity(${item.id}, -1)">−</button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${item.id}, 1)">+</button>

                <p>Amount: ₹${amount}</p>
            </div>
            <hr>
        `;
    });

    bagCount.innerText = count;

    bagTotal.innerText = total;
}


// CHANGE QUANTITY

function changeQuantity(productId, change) {

    const item = bag.find(product => product.id === productId);

    item.quantity += change;

    if (item.quantity <= 0) {
        bag = bag.filter(product => product.id !== productId);
    }

    updateBag();
}


// SHOW / HIDE BAG

function toggleBag() {

    const bagSection = document.getElementById("bag-section");

    bagSection.scrollIntoView({
        behavior: "smooth"
    });
}

// CHECKOUT AND FINAL BILL

function checkout() {

    const customerName = document
        .getElementById("customer-name")
        .value.trim();

    if (customerName === "") {
        alert("Please enter your name!");
        return;
    }

    if (bag.length === 0) {
        alert("Your bag is empty! Add something cute first.");
        return;
    }

    let total = 0;
    let billItems = "";

    bag.forEach(item => {

        let amount = item.price * item.quantity;

        total += amount;

        billItems += `
            <p>
                ${item.name} × ${item.quantity}
                <span>₹${amount}</span>
            </p>
        `;
    });

    const billSection = document.getElementById("bill-section");

    billSection.innerHTML = `
        <h2>♡ Your Little Bill ♡</h2>

        <p>Thank you, ${customerName}!</p>

        <hr>

        ${billItems}

        <hr>

        <h3>Total Amount: ₹${total}</h3>

        <p>Thank you for shopping at THE COZY CORNER!</p>
    `;

    billSection.scrollIntoView({
        behavior: "smooth"
    });
}

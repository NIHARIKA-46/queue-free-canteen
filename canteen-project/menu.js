let cart = [];
let total = 0;

let items = [
  { name: "Veg Rice", price: 40 },
  { name: "Chicken Biryani", price: 120 },
  { name: "Fried Rice", price: 60 },
  { name: "Ice Cream", price: 30 },
  { name: "Coke", price: 20 },
  { name: "Chips", price: 15 },
  { name: "Chocolate", price: 25 }
];

// LOAD MENU
let menuDiv = document.getElementById("menu");

items.forEach((item, index) => {
    menuDiv.innerHTML += `
        <p>
            ${item.name} - ₹${item.price}
            <button onclick="add(${index})">Add</button>
        </p>
    `;
});

// ADD TO CART
function add(i) {
    cart.push(items[i]);
    total += items[i].price;

    renderCart();
}

// SHOW CART
function renderCart() {
    let cartDiv = document.getElementById("cart");
    cartDiv.innerHTML = "";

    cart.forEach((item) => {
        cartDiv.innerHTML += `<p>${item.name} - ₹${item.price}</p>`;
    });

    document.getElementById("total").innerText = total;
}

// CHECKOUT
function checkout() {

    let payment = confirm("Click OK for Online, Cancel for Offline");

    let method = payment ? "Online" : "Offline";

    let roll = localStorage.getItem("rollno");

    alert("Order Placed!\nRoll: " + roll + "\nPayment: " + method + "\nTotal: ₹" + total);

    cart = [];
    total = 0;
    renderCart();
}
import { db, doc, getDoc, setDoc } from "./firebase.js";

/* MENU ITEMS */
const items = [
  { name: "Coke", price: 20, foodType: "veg" },
  { name: "Sprite", price: 20, foodType: "veg" },
  { name: "Idli", price: 30, foodType: "veg" },
  { name: "Dosa", price: 50, foodType: "veg" },
  { name: "Veg Biryani", price: 90, foodType: "veg" },

  { name: "Chicken Biryani", price: 130, foodType: "nonveg" },
  { name: "Chicken 65", price: 120, foodType: "nonveg" },

  { name: "Pizza", price: 120, foodType: "veg" },
  { name: "Burger", price: 60, foodType: "veg" }
];

let currentFilter = "all";

/* FILTER */
window.filterMenu = function(mode) {
  currentFilter = mode;
  renderMenu();
};

/* ADD TO CART */
window.add = async function(name, price) {

  let roll = localStorage.getItem("roll") || "guest";

  const ref = doc(db, "cart", roll);
  const snap = await getDoc(ref);

  let cart = snap.exists() ? snap.data().items || [] : [];

  cart.push({ name, price });

  await setDoc(ref, { items: cart });

  renderCart();
};

/* REMOVE ITEM */
window.removeItem = async function(index) {

  let roll = localStorage.getItem("roll") || "guest";

  const ref = doc(db, "cart", roll);
  const snap = await getDoc(ref);

  let cart = snap.exists() ? snap.data().items || [] : [];

  cart.splice(index, 1);

  await setDoc(ref, { items: cart });

  renderCart();
};

/* CLEAR CART */
window.clearCart = async function() {

  let roll = localStorage.getItem("roll") || "guest";

  await setDoc(doc(db, "cart", roll), {
    items: []
  });

  renderCart();
};

/* MENU RENDER */
function renderMenu() {

  const menu = document.getElementById("menu");

  let html = "";

  items.forEach(i => {

    if (currentFilter === "veg" && i.foodType !== "veg") return;
    if (currentFilter === "nonveg" && i.foodType !== "nonveg") return;

    html += `
      <div class="card">
        <h3>${i.name}</h3>
        <p>₹${i.price}</p>
        <button onclick="add('${i.name}',${i.price})">Add</button>
      </div>
    `;
  });

  menu.innerHTML = html;
}

/* CART RENDER */
async function renderCart() {

  let roll = localStorage.getItem("roll") || "guest";

  const ref = doc(db, "cart", roll);
  const snap = await getDoc(ref);

  let cart = snap.exists() ? snap.data().items || [] : [];

  const div = document.getElementById("cart");

  let total = 0;

  div.innerHTML = "";

  cart.forEach((item, index) => {

    total += item.price;

    div.innerHTML += `
      <div>
        ${item.name} - ₹${item.price}
        <button onclick="removeItem(${index})">❌</button>
      </div>
    `;
  });

  document.getElementById("total").innerText = total;
}

/* INIT */
window.onload = function() {
  renderMenu();
  renderCart();
};
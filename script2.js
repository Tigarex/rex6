

const foods = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 12000,
    description: "Delicious pizza with cheese and fresh tomatoes.",
    image: "IMAGES/pizza.jpeg"
  },

  {
    id: 2,
    name: "Classic beef Burger",
    category: "Burger",
    price: 8500,
    description: "Juicy beef burger with fresh vegetables.",
    image: "IMAGES/burger.jpeg"
  },

  {
    id: 3,
    name: "Grilled Chicken",
    category: "Chicken",
    price: 10000,
    description: "Freshly grilled chicken with delicious seasoning.",
    image: "IMAGES/chicken.jpeg"
  },

  {
    id: 4,
    name: "Jollof Rice",
    category: "Rice",
    price: 7500,
    description: "Nigerian party jollof rice with rich flavour.",
    image: "IMAGES/rice.jpeg"
  },

  {
    id: 5,
    name: "Chicken Pizza",
    category: "Pizza",
    price: 15000,
    description: "Tasty pizza topped with chicken and cheese.",
    image: "IMAGES/chicken1.jpeg"
  },

  {
    id: 6,
    name: "Chicken Burger",
    category: "Burger",
    price: 9000,
    description: "Crispy chicken burger with special sauce.",
    image: "IMAGES/chicken2.jpeg"
  },

  {
    id: 7,
    name: "Fried Chicken",
    category: "Chicken",
    price: 8000,
    description: "Crispy fried chicken prepared fresh.",
    image: "IMAGES/chicken3.jpeg"
  },

  {
    id: 8,
    name: "Fried Rice",
    category: "Rice",
    price: 6500,
    description: "Delicious fried rice with vegetables.",
    image: "IMAGES/rice1.jpeg"
  },

  {
    id: 9,
    name: "Fresh Orange Juice",
    category: "Drinks",
    price: 2500,
    description: "Refreshing fresh orange juice.",
    image: "IMAGES/orange juice.jpeg"
  },

  {
    id: 10,
    name: "Chocolate Milkshake",
    category: "Drinks",
    price: 3500,
    description: "Creamy chocolate milkshake.",
    image: "IMAGES/chocolate.jpeg"
  },

  {
    id: 11,
    name: "Pepperoni Pizza",
    category: "Pizza",
    price: 14000,
    description: "Classic pepperoni pizza with mozzarella.",
    image: "IMAGES/pepperoni pizza.jpeg",
  },

  {
    id: 12,
    name: "Double Beef Burger",
    category: "Burger",
    price: 12000,
    description: "Double beef patties with melted cheese.",
    image: "IMAGES/double beef burger.jpeg"
  }
];

let cart = [];

const deliveryCharge = 1500;

const foodContainer = document.getElementById("foodContainer");
const searchInput = document.getElementById("searchInput");
const cartButton = document.getElementById("cartButton");
const cartSection = document.getElementById("cartSection");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const subtotalElement = document.getElementById("subtotal");
const deliveryFeeElement = document.getElementById("deliveryFee");
const cartTotalElement = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");
const checkoutModal = document.getElementById("checkoutModal");
const checkoutForm = document.getElementById("checkoutForm");
const emptyMessage = document.getElementById("emptyMessage");
let activeCategory = "All";
// Display Food items

function displayFoods(foodList) {
  foodContainer.innerHTML = "";

  emptyMessage.style.display = foodList.length === 0 ? "block" : "none";
  foodList.forEach(food => {
    const foodCard = document.createElement("div");
    foodCard.className = "food-card";
    foodCard.innerHTML = `<img src="${food.image}" alt="${food.name}" loading="lazy" />
    <div class="food-info">
    <h3>${food.name}</h3>
    <p class="description">${food.description}</p>
    <div class="food-bottom">
    <span class="food-price">₦${food.price.toLocaleString("en-NG")}</span>
    <button class="add-cart" data-id="${food.id}">Add To Cart</button>
    </div>
    </div>`;

    foodContainer.appendChild(foodCard);
  })
}

displayFoods(foods);

// Add Food To Cart
foodContainer.addEventListener("click", function(event) {
  const button = event.target.closest(".add-cart");

  if (!button) return;

  const foodId = Number(button.dataset.id);
  const selectedFood = foods.find(food => food.id === foodId);

  if (!selectedFood) return;

  const existingItem = cart.find(item => item.id === foodId);

  if (existingItem) {
    existingItem.quantity++;
  }
  else {
    cart.push({...selectedFood, quantity: 1});
  }
  updateCart();

  button.textContent = "Added!";

  setTimeout(() => {
    button.textContent = "Add to Cart";
  }, 700);
});


// Update Shopping Cart


function updateCart() {
  cartItems.innerHTML = "";
  let subtotal = 0;
  let totalItems = 0;

  cart.forEach(item => {
    subtotal += item.price * item.quantity;
    totalItems += item.quantity;

    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
    cartItem.innerHTML = `
    <div>
      <h4>${item.name}</h4>
      <p>₦${(item.price * item.quantity).toLocaleString("en-NG")}</p>
    </div>

    <div class="cart-controls">
     <button data-action="decrease" data-id="${item.id}">-</button>
     <span>${item.quantity}</span>
     <button data-action="increase" data-id="${item.id}">+</button>
     <button class="remove-btn" data-action="remove" data-id="${item.id}">X</button>
    </div>
    `;

    cartItems.appendChild(cartItem);
  });

  // Calculate delivery Fee

  const delivery = cart.length > 0 ? deliveryCharge : 0;

  // Update cart information

  cartCount.textContent = totalItems;
  subtotalElement.textContent = subtotal.toLocaleString("en-NG");
  deliveryFeeElement.textContent = delivery.toLocaleString("en-NG");
  cartTotalElement.textContent = (subtotal + delivery).toLocaleString("en-NG");
}

// Increase, Decrease, Remove

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) return;

  const action = button.dataset.action;
  const foodId = Number(button.dataset.id);
  const selectedItem = cart.find(item => item.id === foodId);

  if (!selectedItem) return;

  if (action === "increase") {
    selectedItem.quantity++;
  }
  if (action === "decrease") {
    selectedItem.quantity--;

    if (selectedItem.quantity <= 0) {
      cart = cart.filter(item => item.id !== foodId);
    }
  }

  if (action === "remove") {
    cart = cart.filter(item => item.id !== foodId);
  }

  updateCart();
});

// Open And Close Cart

cartButton.addEventListener("click", () => {
  cartSection.classList.add("show");
});

closeCart.addEventListener("click", () => {
  cartSection.classList.remove("show");
});

// Search Food

function filterFoods() {

  const searchValue = searchInput.value.toLowerCase().trim();
  const filteredFoods = foods.filter(food => {
    const matchesCategory = activeCategory === "All" || food.category === activeCategory;
    const matchesSearch = food.name.toLowerCase().includes(searchValue) || food.category.toLowerCase().includes(
      searchValue
    );

    return matchesCategory && matchesSearch;
  });

  displayFoods(filterFoods);

}

searchInput.addEventListener("input", () => {
  filterFoods();
})


// Filter Food Categories

const categoryButtons = document.querySelectorAll(".category-btn");
categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    categoryButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    activeCategory = button.dataset.category;
    searchInput.value = "";
    filterFoods();

    // Clear search when selecting a category

    searchInput.value = "";
  });
});

// Open Checkout

checkoutButton.addEventListener("click", () => {
  if (cart.length === 0) {

    alert("Please add food to your cart first!");

    return;
  }

  checkoutModal.classList.add("show");
});

// Close Checkout

document.getElementById("closeCheckout").addEventListener("click", () => {
  checkoutModal.classList.remove("show");
});

// Place Order

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (cart.length === 0) return;

  const customerName = document.getElementById("customerName").value.trim();
  const customerPhone = document.getElementById("customerPhone").value.trim();
  const customerAddress = document.getElementById("customerAddress").value.trim();

  if (!customerName || !customerPhone || !customerAddress) {
    alert("Please complete all checkout fiels.");

    return;
  }

  const orderNumber = "FH" + Date.now().toString().slice(-8);

  const subotal = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  const delivery = cart.length > 0 ? deliveryCharge : 0;

  const orderTotal = subtotal + delivery;

  alert(`Thank you, ${customerName}!\n\n` +
   `Order Number: ${orderNumber}\n` +
   `Phone: ${customerPhone}\n` +
   `Delivery Address: ${customerAddress}\n` +
   `Total: ₦${orderTotal.toLocaleString("en-NG")}\n\n` +
   `Your demo order has been recieved`
 );

 // Reset the Cart

 cart = [];

 updateCart();

 checkoutForm.reset();

 checkoutModal.classList.remove("show");

 cartSection.classList.remove("show");
});














c

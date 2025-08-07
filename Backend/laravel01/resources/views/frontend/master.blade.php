<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Parth Sales | Electronics Store</title>
  <link rel="stylesheet" href="style.css"/>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"/>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
  
  <!-- Header -->
  <header class="top-header">
    <div class="logo">Parth <span>Sales</span></div>
    <input type="text" placeholder="Search electronics, brands, accessories…" class="search-box" />
    
    <div class="header-icons">
      <div class="dropdown">
        <button class="btn btn-light dropdown-toggle" type="button" data-bs-toggle="dropdown">
          <i class="bi bi-geo-alt"></i> <span id="selectedLocation">Select Location</span>
        </button>
        <ul class="dropdown-menu">
          <li><a class="dropdown-item" href="#" onclick="selectCity('Pune')">Pune</a></li>
          <li><a class="dropdown-item" href="#" onclick="selectCity('Mumbai')">Mumbai</a></li>
          <li><a class="dropdown-item" href="#" onclick="selectCity('Delhi')">Delhi</a></li>
          <li><a class="dropdown-item" href="#" onclick="selectCity('Bangalore')">Bangalore</a></li>
          <li><a class="dropdown-item" href="#" onclick="selectCity('Chennai')">Chennai</a></li>
          <li><a class="dropdown-item" href="#" onclick="selectCity('Kolkata')">Kolkata</a></li>
          <li><a class="dropdown-item" href="#" onclick="selectCity('Hyderabad')">Hyderabad</a></li>
          <li><a class="dropdown-item" href="#" onclick="selectCity('Ahmedabad')">Ahmedabad</a></li>
          <li><a class="dropdown-item" href="#" onclick="selectCity('Jaipur')">Jaipur</a></li>
          <li><a class="dropdown-item" href="#" onclick="selectCity('Chandigarh')">Chandigarh</a></li>
          <li><a class="dropdown-item" href="#" onclick="selectCity('Lucknow')">Lucknow</a></li>
          <li><a class="dropdown-item" href="#" onclick="selectCity('Nagpur')">Nagpur</a></li>
          <li><a class="dropdown-item" href="#" onclick="selectCity('Indore')">Indore</a></li>
          <li><a class="dropdown-item" href="#" onclick="selectCity('Bhopal')">Bhopal</a></li>
          <li><a class="dropdown-item" href="#" onclick="selectCity('Surat')">Surat</a></li>

        </ul>
      </div>

      <!-- Login Button in Header -->
      <div class="header">
        <div class="container">
          <div class="d-flex justify-content-end py-3">
            <button class="btn btn-login" data-bs-toggle="modal" data-bs-target="#authModal" id="loginBtn">
              <i class="bi bi-person-circle"></i> Login
            </button>
          </div>
        </div>
      </div>

      <!-- Cart -->
      <a href="#" onclick="openCart()" style="color: #fcffff;" class="btn btn-outline-light ms-2">
        <i class="fas fa-shopping-cart"></i> Cart 
        <span id="cart-count" style="background: red; color: rgb(255, 255, 255); padding: 2px 6px; border-radius: 50%; font-size: 12px;">0</span>
      </a>

      <!-- Admin Link -->
      <a href="admin.html" class="btn btn-outline-light ms-2" style="color: #fcffff;">
        <i class="fas fa-cog"></i> Admin
      </a>
    </div>
  </header>

  <!-- Navbar -->
  <nav class="navbar">
    <a href="index.html">Home</a>
    <a href="mobiles.html">Mobiles</a>
    <a href="laptop.html">Laptops</a>
    <a href="trimmer.html">Trimmers</a>
    <a href="tv.html">TVs</a>
    <a href="accessories.html">Accessories</a>
    <a href="#">Offers</a>
  </nav>

  <!-- Login/Register Modal -->
  <div class="modal fade" id="authModal" tabindex="-1" aria-labelledby="authModalLabel" aria-hidden="true">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Account</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <!-- Nav tabs -->
          <ul class="nav nav-tabs" id="authTab" role="tablist">
            <li class="nav-item" role="presentation">
              <button class="nav-link active" id="login-tab" data-bs-toggle="tab" data-bs-target="#login" type="button" role="tab">Login</button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="register-tab" data-bs-toggle="tab" data-bs-target="#register" type="button" role="tab">Register</button>
            </li>
          </ul>

          <!-- Tab panes -->
          <div class="tab-content pt-3">
            <!-- Login Form -->
            <div class="tab-pane fade show active" id="login" role="tabpanel">
              <form onsubmit="loginUser(event)">
                <div class="mb-3">
                  <label for="loginEmail" class="form-label">Email</label>
                  <input type="email" class="form-control" id="loginEmail" required>
                </div>
                <div class="mb-3">
                  <label for="loginPassword" class="form-label">Password</label>
                  <input type="password" class="form-control" id="loginPassword" required>
                </div>
                <button type="submit" class="btn btn-primary w-100">Login</button>
              </form>
            </div>

            <!-- Register Form -->
            <div class="tab-pane fade" id="register" role="tabpanel">
              <!-- Register Form (in your modal/tab) -->
                  <form onsubmit="registerUser(event)">
                    <div class="mb-3">
                      <label for="registerName" class="form-label">Name</label>
                      <input type="text" class="form-control" id="registerName" required>
                    </div>
                    <div class="mb-3">
                      <label for="registerEmail" class="form-label">Email</label>
                      <input type="email" class="form-control" id="registerEmail" required>
                    </div>
                    <div class="mb-3">
                      <label for="registerPassword" class="form-label">Password</label>
                      <input type="password" class="form-control" id="registerPassword" required>
                    </div>
                    <div class="mb-3">
                      <label for="registerPasswordConfirmation" class="form-label">Confirm Password</label>
                      <input type="password" class="form-control" id="registerPasswordConfirmation" required>
                    </div>
                    <button type="submit" class="btn btn-success w-100">Register</button>
                  </form>

            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Cart Modal -->
  <div id="cartModal" class="modal">
    <div class="modal-content">
      <span class="close" onclick="closeCart()">&times;</span>
      <h2>Your Cart</h2>
      <div id="cart-items"></div>
      <p><strong>Total:</strong> ₹<span id="cart-total">0</span></p>
      <button onclick="checkout()" style="margin-top: 10px;">Proceed to Checkout</button>
    </div>
  </div>
  <br>
  
  <!-- Banner -->
    <div id="myCarousel" class="carousel slide" data-bs-ride="carousel"Add to CartAdd to CartAdd to CartAdd to Cart data-bs-interval="1900">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="assets/images/banner1.jpg" class="d-block w-100" alt="Slide 1">
    </div>
    <div class="carousel-item">
      <img src="assets/images/banner2.jpg" class="d-block w-100" alt="Slide 2">
    </div>
    <div class="carousel-item">
      <img src="assets/images/banner4.jpg" class="d-block w-100" alt="Slide 2">
    </div>
    <div class="carousel-item">
      <img src="assets/images/banner5.jpg" class="d-block w-100" alt="Slide 3">
    </div>
  </div>
</div><br>

  <!-- Shop by Category -->
  <section class="categories fancy-bg">
    <h2 class="category-heading">Shop by Category</h2>
    <div class="category-grid">
      <a href="mobiles.html" class="category-item">
        <img src="assets/images/phoness.webp" alt="Phones" />
        <p>Mobiles</p>
      </a>
      <a href="laptop.html" class="category-item">
        <img src="assets/images/laptoppss.webp" alt="Laptops" />
        <p>Laptops</p>
      </a>
      <a href="trimmer.html" class="category-item">
        <img src="assets/images/trimm.webp" alt="Trimmers" />
        <p>Trimmers</p>
      </a>
      <a href="tv.html" class="category-item">
        <img src="assets/images/tvvvvvvv.webp" alt="TVs" />
        <p>TVs</p>
      </a>
      <a href="accessories.html" class="category-item">
        <img src="assets/images/pbank.webp" alt="Accessories" />
        <p>Accessories</p>
      </a>
    </div>
  </section>

  <!-- Featured Products -->
  <section class="container mt-5">
    <h2 class="text-center mb-4">Featured Products</h2>
    <div class="row" id="featured-products">
    </div>
  </section>

  <br>
      
  <!-- Offers -->
  <section class="offers">
    <div class="offer-card">💳 10% Off with HDFC Bank Cards</div>
    <div class="offer-card">🎉 ₹500 Cashback on Mobikwik</div>
    <div class="offer-card">💼 No-Cost EMI on Top Products</div>
    <div class="offer-card">📱 Extra Discounts on Credit Card EMI</div>
  </section>
  
  <!-- Footer -->
  <footer>
    <p>© 2025 Parth Sales. All rights reserved.</p>
  </footer>

  <!-- Include Swiper JS -->
  <script src="https://unpkg.com/swiper/swiper-bundle.min.js"></script>
  <!-- Include Bootstrap JS -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>

  <script>
    // Initialize Swiper
    const swiper = new Swiper('.swiper-container', {
      slidesPerView: 1,
      spaceBetween: 10,
      loop: true,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
    });

    // INIT CART FROM localStorage OR EMPTY
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Load products from localStorage
    function loadProducts() {
      const products = JSON.parse(localStorage.getItem("products")) || [];
      const featuredContainer = document.getElementById("featured-products");
      
      if (products.length === 0) {
        featuredContainer.innerHTML = '<p class="text-center">No featured products available</p>';
        return;
      }

      // Display first 4 products as featured
      featuredContainer.innerHTML = products.slice(0, 4).map(product => `
        <div class="col-md-3 mb-4">
          <div class="card h-100">
            <img src="${product.img || 'assets/images/default-product.png'}" class="card-img-top p-2" style="height: 200px; object-fit: contain;" alt="${product.name}">
            <div class="card-body">
              <h5 class="card-title">${product.name}</h5>
              <p class="card-text">${product.desc || ''}</p>
              <p class="price">₹${product.price}</p>
                <button class="btn btn-success" onclick="addToCart('iPhone 15', 99999)">Add to Cart</button>
            </div>
          </div>
        </div>
      `).join('');
    }

    // UPDATE CART ICON COUNT ON LOAD
    document.addEventListener("DOMContentLoaded", () => {
      updateCartDisplay();
      document.getElementById("cart-count").textContent = cart.length;
      loadProducts();
    });

    // ADD TO CART FUNCTION
 function addToCart(name, price) {
 const token = localStorage.getItem('token');

 if (!token) {
   // ✅ Just show login modal, no storing product
 const authModal = bootstrap.Modal.getOrCreateInstance(document.getElementById('authModal'));
 authModal.show();
 alert("Please login to add items to your cart.");
 return;
}

 // ✅ Add the item only if user is logged in
 cart.push({ name, price });
 localStorage.setItem("cart", JSON.stringify(cart));
 document.getElementById("cart-count").textContent = cart.length;
 alert(`${name} added to cart`);
}
 // REMOVE ITEM FROM CART
    function removeFromCart(index) {
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartDisplay();
      document.getElementById("cart-count").textContent = cart.length;
    }

    // SHOW CART MODAL AND ITEMS
    function openCart() {
      updateCartDisplay();
      document.getElementById("cartModal").style.display = "block";
    }

    function closeCart() {
      document.getElementById("cartModal").style.display = "none";
    }

    // CART DISPLAY
    function updateCartDisplay() {
      const cartItems = document.getElementById("cart-items");
      const cartTotal = document.getElementById("cart-total");
      cart = JSON.parse(localStorage.getItem("cart")) || [];

      if (!cartItems || !cartTotal) return;

      cartItems.innerHTML = "";
      let total = 0;

      cart.forEach((item, index) => {
        total += item.price;
        cartItems.innerHTML += `
          <div style="margin-bottom: 10px;">
            ${item.name} - ₹${item.price}
            <button onclick="removeFromCart(${index})" style="margin-left:10px;">Remove</button>
          </div>
        `;
      });

      cartTotal.textContent = total;
      document.getElementById("cart-count").textContent = cart.length;
    }

    function checkout() {
      if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
      }
      alert("Proceeding to checkout...");
      cart = [];
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartDisplay();
      document.getElementById("cart-count").textContent = 0;
      closeCart();
    }

    // Location functions
    function selectCity(city) {
      document.getElementById("selectedLocation").textContent = city;
      localStorage.setItem("location", city);
    }

    // Load saved location
    window.onload = function() {
      const savedLocation = localStorage.getItem("location");
      if (savedLocation) {
        document.getElementById("selectedLocation").textContent = savedLocation;
      }
    };

    // --- REGISTER FUNCTION ---
function registerUser(event) {
  event.preventDefault();
  const name = document.getElementById('registerName').value;
  const email = document.getElementById('registerEmail').value;
  const password = document.getElementById('registerPassword').value;

  const password_confirmation = prompt("Please confirm your password:", "");
  if (!password_confirmation || password !== password_confirmation) {
    alert("Password and confirmation do not match!");
    return;
  }

  fetch('http://127.0.0.1:8000/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({ name, email, password, password_confirmation })
  })
  .then(async res => {
    const data = await res.json();
    if (res.ok && data.token) {
      localStorage.setItem('token', data.token);
      alert("Registration successful!");
    } else if (data.errors) {
      const firstKey = Object.keys(data.errors)[0];
      alert("Registration error: " + data.errors[firstKey][0]);
    } else if (data.message) {
      alert("Registration failed: " + data.message);
    } else {
      alert("Registration failed: Unknown error.");
    }
  })
  .catch(err => alert("Registration error: " + err));
}

// --- LOGIN FUNCTION ---
function loginUser(event) {
 event.preventDefault();
 const email = document.getElementById('loginEmail').value;
 const password = document.getElementById('loginPassword').value;

fetch('http://127.0.0.1:8000/api/login', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
 body: JSON.stringify({ email, password })
 })
 .then(async res => {
 const data = await res.json();
 if (res.ok && data.token) {
localStorage.setItem('token', data.token);
 alert("Login successful!");
 document.getElementById('loginBtn').innerHTML =
 `<i class="bi bi-person-circle"></i> ${data.user.name}`;

 const modal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
if (modal) modal.hide();
 } else if (data.message) {
 alert("Login failed: " + data.message);
 } else {
 alert("Login failed: Unknown error.");
 }
 })
 .catch(err => alert("Login failed: " + err));
}

  </script>
</body>
</html>
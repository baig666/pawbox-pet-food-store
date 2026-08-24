// ==================== DATA ====================
const productImages = {
    1: 'C:/Users/Adnan/.agnes/temporary/2026-08-24/20260824_1/work/.agnes/cache/search/web_images/2026-08-24/599190571aeb2a68673e843a592bdfff929aeee4893c8c074d9a7cd14502f85f.webp',
    2: 'C:/Users/Adnan/.agnes/temporary/2026-08-24/20260824_1/work/.agnes/cache/search/web_images/2026-08-24/d5fed66b0baa77814405f0550945864663c2e715f304589a133c1dc24fe04c3f.webp',
    3: 'C:/Users/Adnan/.agnes/temporary/2026-08-24/20260824_1/work/.agnes/cache/search/web_images/2026-08-24/7e58db5cc7bda68b5f03e0da97f37535be96647daa7dea40214771cd2b9fa8cd.jpg',
    4: 'C:/Users/Adnan/.agnes/temporary/2026-08-24/20260824_1/work/.agnes/cache/search/web_images/2026-08-24/b496ac999a6d37a94f5ac7c1d0b5a610c7a613cca3192a6993c83f15945320aa.jpg',
    5: 'C:/Users/Adnan/.agnes/temporary/2026-08-24/20260824_1/work/.agnes/cache/search/web_images/2026-08-24/68346de8b689cf6c9b9d5925d11360c2feb5a7b5511f5791e623f50e3c695510.jpg',
    6: 'C:/Users/Adnan/.agnes/temporary/2026-08-24/20260824_1/work/.agnes/cache/search/web_images/2026-08-24/0d707a53f2307ade482e77b7d3d99b2b7625b1fde2cb2764b327002143f405cb.jpg',
    7: 'C:/Users/Adnan/.agnes/temporary/2026-08-24/20260824_1/work/.agnes/cache/search/web_images/2026-08-24/f27308ba971ea0d6ec826319f6f316f2f12a822094890858635c86e2b54f6f1b.jpg',
    8: 'C:/Users/Adnan/.agnes/temporary/2026-08-24/20260824_1/work/.agnes/cache/search/web_images/2026-08-24/81bbb09ebf4b47db3456225885181983f10f41810e1b2c084c86879104052a95.webp',
    9: 'C:/Users/Adnan/.agnes/temporary/2026-08-24/20260824_1/work/.agnes/cache/search/web_images/2026-08-24/55b79065475e69daba64c385a9dc8e27d828109da30986c4df8291f15782be7a.webp',
    10: 'C:/Users/Adnan/.agnes/temporary/2026-08-24/20260824_1/work/.agnes/cache/search/web_images/2026-08-24/40fc180c162ae958964632a3f6f566e0f256644b94c62addc2a0a9d4ffbb5812.jpg',
    11: 'C:/Users/Adnan/.agnes/temporary/2026-08-24/20260824_1/work/.agnes/cache/search/web_images/2026-08-24/25e8363b84f2db97a389d19f9059e33e67e607015238a4b2b812a14d6e58bbb9.webp',
    12: 'C:/Users/Adnan/.agnes/temporary/2026-08-24/20260824_1/work/.agnes/cache/search/web_images/2026-08-24/be39a5502385bcf83a431e139a7c020a7c9da8aec5d82e716561ca3e31672861.jpg',
};

const products = [
    { id: 1, name: 'IAMS ProActive Health Adult', category: 'cat', type: 'dry', emoji: '🐱', price: 24.99, originalPrice: 29.99, badge: 'bestseller', desc: 'Chicken-first protein for strong muscles & healthy gut. Made with real chicken as the #1 ingredient.', weight: '3.5 lb', rating: 4.9, reviews: 2847, image: productImages[1] },
    { id: 2, name: 'Royal Canin Indoor Adult', category: 'cat', type: 'dry', emoji: '🐱', price: 32.99, originalPrice: 38.99, badge: '', desc: 'Specially formulated for indoor cats with controlled calories to maintain ideal weight.', weight: '7 lb', rating: 4.8, reviews: 1923, image: productImages[2] },
    { id: 3, name: "Hill's Science Diet Cat", category: 'cat', type: 'wet', emoji: '🐱', price: 18.99, originalPrice: null, badge: 'new', desc: 'Veterinarian-recommended wet food for adult cats with optimal nutrition.', weight: '12 cans', rating: 4.7, reviews: 1456, image: productImages[3] },
    { id: 4, name: 'Blue Buffalo Life Protection', category: 'dog', type: 'dry', emoji: '🐕', price: 42.99, originalPrice: 49.99, badge: 'bestseller', desc: 'Real chicken & whole grains for adult dogs. Contains LifeSource Bits.', weight: '15 lb', rating: 4.9, reviews: 3421, image: productImages[4] },
    { id: 5, name: 'Wellness Complete Health', category: 'dog', type: 'dry', emoji: '🐕', price: 38.99, originalPrice: null, badge: '', desc: 'Deboned chicken, brown rice & omega fatty acids for skin & coat health.', weight: '12 lb', rating: 4.8, reviews: 2156, image: productImages[5] },
    { id: 6, name: 'Purina Pro Plan Dog', category: 'dog', type: 'wet', emoji: '🐕', price: 28.99, originalPrice: 34.99, badge: '', desc: 'Salmon & rice formula for sensitive stomachs. High protein for muscle health.', weight: '12 cans', rating: 4.7, reviews: 1789, image: productImages[6] },
    { id: 7, name: 'IAMS Sensitive Skin Cat', category: 'cat', type: 'dry', emoji: '🐱', price: 26.99, originalPrice: null, badge: '', desc: 'Omega 6 & 3 for healthy skin & shiny coat. Easy to digest formula.', weight: '3.5 lb', rating: 4.6, reviews: 987, image: productImages[7] },
    { id: 8, name: "Hill's Prescription Diet k/d", category: 'dog', type: 'dry', emoji: '🐕', price: 54.99, originalPrice: 62.99, badge: '', desc: 'Joint health support for senior dogs. Clinically proven nutrition.', weight: '10 lb', rating: 4.9, reviews: 2345, image: productImages[8] },
    { id: 9, name: 'Royal Canin Weight Care Dog', category: 'dog', type: 'dry', emoji: '🐕', price: 35.99, originalPrice: null, badge: 'new', desc: 'Low fat formula for weight management. Helps maintain lean muscle mass.', weight: '11 lb', rating: 4.7, reviews: 1567, image: productImages[9] },
    { id: 10, name: 'IAMS Perfect Weight Cat', category: 'cat', type: 'dry', emoji: '🐱', price: 23.99, originalPrice: 27.99, badge: '', desc: 'High protein, low carb for healthy weight. L-carnitine for metabolism.', weight: '3.5 lb', rating: 4.8, reviews: 1234, image: productImages[10] },
    { id: 11, name: 'Purina ONE SmartBlend Dog', category: 'dog', type: 'dry', emoji: '🐕', price: 29.99, originalPrice: null, badge: '', desc: 'Real turkey & whole grains formula. Supports immune health.', weight: '10 lb', rating: 4.6, reviews: 1890, image: productImages[11] },
    { id: 12, name: 'Wellness Core Grain Free Cat', category: 'cat', type: 'dry', emoji: '🐱', price: 34.99, originalPrice: 39.99, badge: 'bestseller', desc: 'High-protein grain-free for cats. Real turkey & chicken.', weight: '4 lb', rating: 4.9, reviews: 2567, image: productImages[12] },
];

const petBreeds = {
    cat: ['Persian', 'Siamese', 'Maine Coon', 'British Shorthair', 'Ragdoll', 'Bengal', 'Sphynx', 'Abyssinian', 'Scottish Fold', 'Other'],
    dog: ['Labrador Retriever', 'Golden Retriever', 'German Shepherd', 'French Bulldog', 'Bulldog', 'Poodle', 'Beagle', 'Rottweiler', 'Siberian Husky', 'Chihuahua', 'Other']
};

const notifications = [
    { id: 1, type: 'promo', title: '🎉 Special Offer!', message: 'Get 50% off your first subscription box!', time: '2 hours ago', read: false },
    { id: 2, type: 'reminder', title: '⏰ Refill Reminder', message: 'Your food for Whiskers will run out in 3 days', time: '1 day ago', read: false },
    { id: 3, type: 'delivery', title: '📦 Delivery Update', message: 'Your order #1234 has been shipped!', time: '3 days ago', read: true },
    { id: 4, type: 'new', title: '🆕 New Product', message: 'Wellness Core Grain Free is now available!', time: '1 week ago', read: true },
];

// ==================== STATE ====================
let state = {
    pets: JSON.parse(localStorage.getItem('pawbox_pets')) || [],
    cart: JSON.parse(localStorage.getItem('pawbox_cart')) || [],
    subscriptions: JSON.parse(localStorage.getItem('pawbox_subs')) || [],
    orders: JSON.parse(localStorage.getItem('pawbox_orders')) || [],
    wishlist: JSON.parse(localStorage.getItem('pawbox_wishlist')) || [],
    notifications: JSON.parse(localStorage.getItem('pawbox_notifications')) || notifications,
    currentFilter: 'all',
    user: JSON.parse(localStorage.getItem('pawbox_user')) || null,
    profile: JSON.parse(localStorage.getItem('pawbox_profile')) || {},
    checkoutStep: 1,
    checkoutData: {}
};

function saveState() {
    localStorage.setItem('pawbox_pets', JSON.stringify(state.pets));
    localStorage.setItem('pawbox_cart', JSON.stringify(state.cart));
    localStorage.setItem('pawbox_subs', JSON.stringify(state.subscriptions));
    localStorage.setItem('pawbox_orders', JSON.stringify(state.orders));
    localStorage.setItem('pawbox_wishlist', JSON.stringify(state.wishlist));
    localStorage.setItem('pawbox_notifications', JSON.stringify(state.notifications));
    localStorage.setItem('pawbox_user', JSON.stringify(state.user));
    localStorage.setItem('pawbox_profile', JSON.stringify(state.profile));
}

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderPets();
    renderCart();
    renderWishlist();
    renderNotifications();
    renderOrders();
    setupEventListeners();
    checkRefillReminders();
    updateAuthUI();
    updateNotificationBadge();
});

// ==================== AUTH FUNCTIONS ====================
function updateAuthUI() {
    const navActions = document.getElementById('navActions');
    if (state.user) {
        const initials = (state.user.firstName?.[0] || '') + (state.user.lastName?.[0] || '');
        navActions.innerHTML = `
            <button class="btn-icon" id="notifBtn" onclick="openModal('notifModal')" title="Notifications">🔔</button>
            <button class="btn-icon" id="wishlistBtn" onclick="openModal('wishlistModal')" title="Wishlist">♡</button>
            <button class="btn-icon" id="profileBtn" onclick="openProfile()" title="Profile">${initials || '👤'}</button>
            <button class="btn-outline btn-sm" onclick="handleLogout()">Logout</button>
            <button class="btn-primary" id="cartBtn">🛒 Cart (${state.cart.reduce((s,c)=>s+c.qty,0)})</button>
        `;
    } else {
        navActions.innerHTML = `
            <button class="btn-icon" id="notifBtn" onclick="showToast('Please login to view notifications', 'error')" title="Notifications">🔔</button>
            <button class="btn-icon" id="wishlistBtn" onclick="showToast('Please login to view wishlist', 'error')" title="Wishlist">♡</button>
            <button class="btn-outline" id="loginBtn">Login</button>
            <button class="btn-primary" id="cartBtn">🛒 Cart (${state.cart.reduce((s,c)=>s+c.qty,0)})</button>
        `;
        document.getElementById('loginBtn').addEventListener('click', () => openModal('loginModal'));
    }
    
    // Cart button handler
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) cartBtn.addEventListener('click', () => openModal('cartModal'));
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const users = JSON.parse(localStorage.getItem('pawbox_users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        state.user = { firstName: user.firstName, lastName: user.lastName, email: user.email };
        state.profile = user.profile || {};
    } else {
        state.user = { firstName: email.split('@')[0], lastName: '', email: email };
        state.profile = {};
    }
    
    saveState();
    updateAuthUI();
    closeModal('loginModal');
    showToast(`Welcome back, ${state.user.firstName}! 🎉`, 'success');
}

function handleRegister(e) {
    e.preventDefault();
    const firstName = document.getElementById('regFirstName').value;
    const lastName = document.getElementById('regLastName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    
    if (password !== confirmPassword) {
        showToast('Passwords do not match!', 'error');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('pawbox_users')) || [];
    if (users.find(u => u.email === email)) {
        showToast('Email already registered!', 'error');
        return;
    }
    
    const newUser = { firstName, lastName, email, password, profile: {}, createdAt: new Date().toISOString() };
    users.push(newUser);
    localStorage.setItem('pawbox_users', JSON.stringify(users));
    
    state.user = { firstName, lastName, email };
    state.profile = {};
    saveState();
    updateAuthUI();
    closeModal('loginModal');
    showToast(`Welcome to PawBox, ${firstName}! 🐾`, 'success');
}

function socialLogin(provider) {
    state.user = { firstName: `${provider} User`, lastName: '', email: `user@${provider.toLowerCase()}.com` };
    saveState();
    updateAuthUI();
    closeModal('loginModal');
    showToast(`Signed in with ${provider}! 🎉`, 'success');
}

function handleLogout() {
    state.user = null;
    state.profile = {};
    saveState();
    updateAuthUI();
    showToast('Logged out successfully', 'success');
}

// ==================== PRODUCTS ====================
function renderProducts(filter = 'all') {
    const grid = document.getElementById('productsGrid');
    let filtered = products;
    
    if (filter === 'all') {
        filtered = products;
    } else if (filter === 'sens') {
        filtered = products.filter(p => p.category === 'cat' && (p.name.toLowerCase().includes('sensitive') || p.desc.toLowerCase().includes('sensitive')));
    } else if (filter === 'weight') {
        filtered = products.filter(p => p.name.toLowerCase().includes('weight'));
    } else if (filter === 'dry') {
        filtered = products.filter(p => p.type === 'dry');
    } else if (filter === 'wet') {
        filtered = products.filter(p => p.type === 'wet');
    } else {
        filtered = products.filter(p => p.category === filter);
    }

    grid.innerHTML = filtered.map(p => `
        <div class="product-card" data-id="${p.id}">
            <div class="product-image" style="background-image: url('${p.image}'); background-size: cover; background-position: center;">
                ${p.badge ? `<span class="product-badge ${p.badge}">${p.badge}</span>` : ''}
                <div class="product-image-overlay"></div>
                <button class="btn-wishlist" onclick="event.stopPropagation(); toggleWishlist(${p.id})" title="Add to Wishlist">${state.wishlist.includes(p.id) ? '❤️' : '♡'}</button>
            </div>
            <div class="product-info">
                <div class="product-category">${p.category === 'cat' ? '🐱 Cat Food' : '🐕 Dog Food'} · ${p.type === 'dry' ? 'Dry' : 'Wet'}</div>
                <h3 class="product-name">${p.name}</h3>
                <p class="product-desc">${p.desc}</p>
                <div class="product-meta">
                    <span>📦 ${p.weight}</span>
                    <span>⭐ ${p.rating}</span>
                    <span>💬 ${p.reviews}</span>
                </div>
                <div class="product-footer">
                    <div class="product-price">
                        $${p.price}
                        ${p.originalPrice ? `<span class="original">$${p.originalPrice}</span>` : ''}
                    </div>
                    <div class="product-actions">
                        <button class="btn-quick-view" onclick="quickView(${p.id})">Quick View</button>
                        <button class="btn-add-cart" onclick="addToCart(${p.id})">Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function quickView(productId) {
    const p = products.find(pr => pr.id === productId);
    if (!p) return;
    
    const isWishlisted = state.wishlist.includes(p.id);
    
    document.getElementById('productModalBody').innerHTML = `
        <div class="quick-view-layout">
            <div class="qv-image" style="background-image: url('${p.image}'); background-size: cover; background-position: center;"></div>
            <div class="qv-details">
                <span class="product-category">${p.category === 'cat' ? '🐱 Cat Food' : '🐕 Dog Food'}</span>
                <h2>${p.name}</h2>
                <div class="qv-rating">
                    <span class="stars">${'⭐'.repeat(Math.floor(p.rating))}</span>
                    <span>${p.rating} (${p.reviews} reviews)</span>
                </div>
                <div class="qv-price">
                    <span class="current">$${p.price}</span>
                    ${p.originalPrice ? `<span class="original">$${p.originalPrice}</span><span class="save">Save $${(p.originalPrice - p.price).toFixed(2)}</span>` : ''}
                </div>
                <p class="qv-desc">${p.desc}</p>
                <div class="qv-meta">
                    <div class="qv-meta-item">
                        <span class="qv-meta-label">Weight:</span>
                        <span>${p.weight}</span>
                    </div>
                    <div class="qv-meta-item">
                        <span class="qv-meta-label">Type:</span>
                        <span>${p.type === 'dry' ? '🥣 Dry Food' : '🥫 Wet Food'}</span>
                    </div>
                </div>
                <div class="qv-actions">
                    <button class="btn-quick-add" onclick="addToCart(${p.id}); closeModal('productModal')">Add to Cart</button>
                    <button class="btn-wishlist-lg" onclick="toggleWishlist(${p.id}); quickView(${p.id})">${isWishlisted ? '❤️ Remove from Wishlist' : '♡ Add to Wishlist'}</button>
                </div>
            </div>
        </div>
    `;
    openModal('productModal');
}

// ==================== PET MANAGEMENT ====================
function openPetModal(petId = null) {
    if (!state.user) {
        showToast('Please login to manage your pets!', 'error');
        openModal('loginModal');
        return;
    }
    
    const modal = document.getElementById('petModal');
    const title = document.getElementById('petModalTitle');
    const form = document.getElementById('petForm');

    if (petId) {
        const pet = state.pets.find(p => p.id === petId);
        title.textContent = 'Edit Pet Profile';
        document.getElementById('petId').value = pet.id;
        document.getElementById('petName').value = pet.name;
        document.getElementById('petSpecies').value = pet.species;
        updateBreedOptions(pet.breed);
        document.getElementById('petBreed').value = pet.breed;
        document.getElementById('petAge').value = pet.age;
        document.getElementById('petWeight').value = pet.weight;
        document.getElementById('petActivity').value = pet.activity;
        document.getElementById('petDiet').value = pet.diet;
    } else {
        title.textContent = 'Add New Pet';
        form.reset();
        document.getElementById('petId').value = '';
    }

    modal.classList.add('active');
}

function updateBreedOptions(selectedBreed = '') {
    const species = document.getElementById('petSpecies').value;
    const breedSelect = document.getElementById('petBreed');
    breedSelect.innerHTML = '<option value="">Select breed</option>';
    
    if (species && petBreeds[species]) {
        petBreeds[species].forEach(breed => {
            const opt = document.createElement('option');
            opt.value = breed;
            opt.textContent = breed;
            if (breed === selectedBreed) opt.selected = true;
            breedSelect.appendChild(opt);
        });
    }
}

function savePet(e) {
    e.preventDefault();
    const id = document.getElementById('petId').value;
    const pet = {
        id: id ? parseInt(id) : Date.now(),
        name: document.getElementById('petName').value,
        species: document.getElementById('petSpecies').value,
        breed: document.getElementById('petBreed').value,
        age: parseFloat(document.getElementById('petAge').value),
        weight: parseFloat(document.getElementById('petWeight').value),
        activity: document.getElementById('petActivity').value,
        diet: document.getElementById('petDiet').value,
        avatar: document.getElementById('petSpecies').value === 'cat' ? '🐱' : '🐕',
        createdAt: new Date().toISOString()
    };
    
    if (id) {
        const idx = state.pets.findIndex(p => p.id === parseInt(id));
        state.pets[idx] = pet;
        showToast('Pet profile updated!', 'success');
    } else {
        state.pets.push(pet);
        showToast('Pet added successfully!', 'success');
    }
    
    saveState();
    renderPets();
    renderRecommendations();
    closeModal('petModal');
}

function deletePet(petId) {
    if (confirm('Are you sure you want to remove this pet?')) {
        state.pets = state.pets.filter(p => p.id !== petId);
        saveState();
        renderPets();
        renderRecommendations();
        showToast('Pet removed', 'error');
    }
}

function renderPets() {
    const container = document.getElementById('petsContainer');
    const petsHtml = state.pets.map(pet => `
        <div class="pet-card">
            <div class="pet-card-header">
                <div class="pet-avatar">${pet.avatar}</div>
                <div class="pet-info">
                    <h3>${pet.name}</h3>
                    <p>${pet.breed} · ${pet.species}</p>
                </div>
            </div>
            <div class="pet-details">
                <div class="pet-detail"><strong>Age:</strong> ${pet.age} years</div>
                <div class="pet-detail"><strong>Weight:</strong> ${pet.weight} kg</div>
                <div class="pet-detail"><strong>Activity:</strong> ${pet.activity.charAt(0).toUpperCase() + pet.activity.slice(1)}</div>
                <div class="pet-detail"><strong>Diet:</strong> ${pet.diet.charAt(0).toUpperCase() + pet.diet.slice(1)}</div>
            </div>
            <div class="pet-card-actions">
                <button class="btn-edit" onclick="openPetModal(${pet.id})">Edit Profile</button>
                <button class="btn-delete" onclick="deletePet(${pet.id})">Delete</button>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = petsHtml + `
        <div class="add-pet-card" onclick="openPetModal()">
            <div class="add-pet-icon">+</div>
            <p>Add New Pet</p>
        </div>
    `;
}

// ==================== RECOMMENDATIONS ENGINE ====================
function getRecommendations() {
    if (state.pets.length === 0) return null;
    
    return state.pets.map(pet => {
        const petProducts = products.filter(p => p.category === pet.species);
        
        let matchedProducts = [];
        if (pet.diet === 'sensitive') {
            matchedProducts = petProducts.filter(p => p.name.toLowerCase().includes('sensitive') || p.desc.toLowerCase().includes('sensitive'));
        } else if (pet.diet === 'weight') {
            matchedProducts = petProducts.filter(p => p.name.toLowerCase().includes('weight'));
        } else {
            matchedProducts = petProducts.slice(0, 3);
        }
        
        const baseCalories = pet.weight * 30;
        const activityMultiplier = { low: 0.8, medium: 1.0, high: 1.2 }[pet.activity];
        const dailyCalories = baseCalories * activityMultiplier;
        const servingsPerBag = 20;
        const daysPerBag = Math.round(servingsPerBag / (dailyCalories / 500));
        const nextRefill = new Date();
        nextRefill.setDate(nextRefill.getDate() + daysPerBag - 3);
        
        const nutritionScore = Math.min(95, 70 + Math.random() * 20);
        
        return {
            pet,
            products: matchedProducts.slice(0, 2),
            dailyCalories: Math.round(dailyCalories),
            servingsPerDay: Math.round(dailyCalories / 500),
            nextRefill,
            nutritionScore: Math.round(nutritionScore)
        };
    });
}

function renderRecommendations() {
    const container = document.getElementById('recommendationsPreview');
    const recs = getRecommendations();
    
    if (!recs || recs.length === 0) {
        container.innerHTML = `
            <div class="recommendation-placeholder">
                <span>🐾</span>
                <p>Add a pet profile to see personalized recommendations</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = recs.map(rec => `
        <div class="recommendation-plan">
            <div class="plan-header">
                <span class="plan-pet-name">${rec.pet.avatar} ${rec.pet.name}</span>
                <span class="plan-score">Score: ${rec.nutritionScore}/100</span>
            </div>
            <div class="plan-details">
                <div class="plan-detail">
                    <div class="plan-detail-label">Daily Calories</div>
                    <div class="plan-detail-value">${rec.dailyCalories} kcal</div>
                </div>
                <div class="plan-detail">
                    <div class="plan-detail-label">Servings/Day</div>
                    <div class="plan-detail-value">${rec.servingsPerDay} cups</div>
                </div>
                <div class="plan-detail">
                    <div class="plan-detail-label">Next Refill</div>
                    <div class="plan-detail-value">${rec.nextRefill.toLocaleDateString()}</div>
                </div>
                <div class="plan-detail">
                    <div class="plan-detail-label">Diet Type</div>
                    <div class="plan-detail-value">${rec.pet.diet.charAt(0).toUpperCase() + rec.pet.diet.slice(1)}</div>
                </div>
            </div>
            <div class="plan-products">
                ${rec.products.map(p => `
                    <div class="plan-product">
                        <div class="plan-product-icon" style="background-image: url('${p.image}'); background-size: cover; background-position: center; color: transparent;">${p.emoji}</div>
                        <div class="plan-product-info">
                            <div class="plan-product-name">${p.name}</div>
                            <div class="plan-product-desc">${p.weight} · ⭐ ${p.rating}</div>
                        </div>
                        <div class="plan-product-price">$${p.price}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// ==================== CART ====================
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = state.cart.find(c => c.productId === productId);
    
    if (existing) {
        existing.qty += 1;
    } else {
        state.cart.push({ productId, qty: 1 });
    }
    
    saveState();
    renderCart();
    showToast(`${product.name} added to cart!`, 'success');
}

function updateQty(productId, delta) {
    const item = state.cart.find(c => c.productId === productId);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            state.cart = state.cart.filter(c => c.productId !== productId);
        }
        saveState();
        renderCart();
    }
}

function renderCart() {
    const count = state.cart.reduce((sum, c) => sum + c.qty, 0);
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) cartBtn.textContent = `🛒 Cart (${count})`;
    
    if (state.cart.length === 0) {
        document.getElementById('cartItems').innerHTML = '<p style="text-align:center;color:var(--gray-500);padding:2rem;">Your cart is empty</p>';
        document.getElementById('cartTotal').textContent = '$0.00';
        return;
    }
    
    const total = state.cart.reduce((sum, c) => {
        const p = products.find(pr => pr.id === c.productId);
        return sum + (p.price * c.qty);
    }, 0);
    
    document.getElementById('cartItems').innerHTML = state.cart.map(c => {
        const p = products.find(pr => pr.id === c.productId);
        return `
            <div class="cart-item">
                <div class="cart-item-icon" style="background-image: url('${p.image}'); background-size: cover; background-position: center; color: transparent;">${p.emoji}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${p.name}</div>
                    <div class="cart-item-price">$${p.price}</div>
                </div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="updateQty(${p.id}, -1)">−</button>
                    <span>${c.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${p.id}, 1)">+</button>
                </div>
            </div>
        `;
    }).join('');
    
    document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
}

function checkout() {
    if (state.cart.length === 0) {
        showToast('Your cart is empty!', 'error');
        return;
    }
    
    if (!state.user) {
        closeModal('cartModal');
        showToast('Please login to checkout!', 'error');
        openModal('loginModal');
        return;
    }
    
    openModal('checkoutModal');
    resetCheckout();
}

// ==================== CHECKOUT ====================
function resetCheckout() {
    state.checkoutStep = 1;
    state.checkoutData = {};
    updateCheckoutSteps();
}

function goToCheckoutStep(step) {
    if (step === 2) {
        // Validate shipping
        const firstName = document.getElementById('shipFirstName')?.value;
        const address = document.getElementById('shipAddress')?.value;
        if (!firstName || !address) {
            showToast('Please fill in shipping details', 'error');
            return;
        }
        state.checkoutData.shipping = {
            firstName,
            lastName: document.getElementById('shipLastName')?.value,
            address,
            apt: document.getElementById('shipApt')?.value,
            city: document.getElementById('shipCity')?.value,
            zip: document.getElementById('shipZip')?.value,
            phone: document.getElementById('shipPhone')?.value
        };
    }
    
    if (step === 3) {
        // Validate payment
        const payment = document.querySelector('input[name="payment"]:checked')?.value;
        if (payment === 'card') {
            const cardNum = document.getElementById('cardNumber')?.value;
            if (!cardNum) {
                showToast('Please enter card details', 'error');
                return;
            }
            state.checkoutData.payment = { method: 'card' };
        } else {
            state.checkoutData.payment = { method: payment };
        }
        renderOrderSummary();
    }
    
    state.checkoutStep = step;
    updateCheckoutSteps();
}

function updateCheckoutSteps() {
    document.querySelectorAll('.checkout-step').forEach(s => {
        s.classList.toggle('active', parseInt(s.dataset.step) <= state.checkoutStep);
        s.classList.toggle('completed', parseInt(s.dataset.step) < state.checkoutStep);
    });
    
    document.getElementById('checkoutStep1').style.display = state.checkoutStep === 1 ? 'block' : 'none';
    document.getElementById('checkoutStep2').style.display = state.checkoutStep === 2 ? 'block' : 'none';
    document.getElementById('checkoutStep3').style.display = state.checkoutStep === 3 ? 'block' : 'none';
}

function renderOrderSummary() {
    const total = state.cart.reduce((sum, c) => {
        const p = products.find(pr => pr.id === c.productId);
        return sum + (p.price * c.qty);
    }, 0);
    const shipping = total > 50 ? 0 : 5.99;
    const tax = total * 0.08;
    const grandTotal = total + shipping + tax;
    
    document.getElementById('checkoutSummary').innerHTML = `
        <div class="order-summary">
            ${state.cart.map(c => {
                const p = products.find(pr => pr.id === c.productId);
                return `<div class="summary-item"><span>${p.emoji} ${p.name} x${c.qty}</span><span>$${(p.price * c.qty).toFixed(2)}</span></div>`;
            }).join('')}
            <div class="summary-divider"></div>
            <div class="summary-row"><span>Subtotal</span><span>$${total.toFixed(2)}</span></div>
            <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span></div>
            <div class="summary-row"><span>Tax</span><span>$${tax.toFixed(2)}</span></div>
            <div class="summary-row total"><span>Total</span><span>$${grandTotal.toFixed(2)}</span></div>
        </div>
        <div class="shipping-info">
            <p><strong>Shipping to:</strong> ${state.checkoutData.shipping?.firstName} ${state.checkoutData.shipping?.lastName}</p>
            <p>${state.checkoutData.shipping?.address}</p>
            <p>${state.checkoutData.shipping?.city}, ${state.checkoutData.shipping?.zip}</p>
        </div>
    `;
}

function placeOrder() {
    const total = state.cart.reduce((sum, c) => {
        const p = products.find(pr => pr.id === c.productId);
        return sum + (p.price * c.qty);
    }, 0);
    
    const order = {
        id: Date.now(),
        items: [...state.cart],
        total,
        shipping: state.checkoutData.shipping,
        payment: state.checkoutData.payment,
        status: 'processing',
        estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        createdAt: new Date().toISOString()
    };
    
    state.orders.unshift(order);
    state.cart = [];
    saveState();
    renderCart();
    renderOrders();
    closeModal('checkoutModal');
    showToast('Order placed successfully! 🎉', 'success');
}

// ==================== WISHLIST ====================
function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    if (idx > -1) {
        state.wishlist.splice(idx, 1);
        showToast('Removed from wishlist', 'success');
    } else {
        state.wishlist.push(productId);
        showToast('Added to wishlist! ♡', 'success');
    }
    saveState();
    renderProducts(state.currentFilter);
    renderWishlist();
}

function renderWishlist() {
    const container = document.getElementById('wishlistItems');
    if (state.wishlist.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:var(--gray-500);padding:2rem;">Your wishlist is empty</p>';
        return;
    }
    
    container.innerHTML = state.wishlist.map(pid => {
        const p = products.find(pr => pr.id === pid);
        return `
            <div class="wishlist-item">
                <div class="wishlist-item-img" style="background-image: url('${p.image}'); background-size: cover;"></div>
                <div class="wishlist-item-info">
                    <h4>${p.name}</h4>
                    <p>$${p.price}</p>
                </div>
                <button class="btn-add-cart" onclick="addToCart(${p.id})">Add to Cart</button>
                <button class="btn-remove-wish" onclick="toggleWishlist(${p.id})">✕</button>
            </div>
        `;
    }).join('');
}

// ==================== NOTIFICATIONS ====================
function renderNotifications() {
    const container = document.getElementById('notifItems');
    const unread = state.notifications.filter(n => !n.read).length;
    
    if (state.notifications.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:var(--gray-500);padding:2rem;">No notifications</p>';
        return;
    }
    
    container.innerHTML = state.notifications.map(n => `
        <div class="notif-item ${n.read ? 'read' : 'unread'}" onclick="markNotifRead(${n.id})">
            <div class="notif-icon">${n.type === 'promo' ? '🎉' : n.type === 'reminder' ? '⏰' : n.type === 'delivery' ? '📦' : '🆕'}</div>
            <div class="notif-content">
                <div class="notif-title">${n.title}</div>
                <div class="notif-message">${n.message}</div>
                <div class="notif-time">${n.time}</div>
            </div>
            ${!n.read ? '<div class="notif-dot"></div>' : ''}
        </div>
    `).join('');
    
    updateNotificationBadge();
}

function markNotifRead(notifId) {
    const notif = state.notifications.find(n => n.id === notifId);
    if (notif) notif.read = true;
    saveState();
    renderNotifications();
}

function markAllNotifsRead() {
    state.notifications.forEach(n => n.read = true);
    saveState();
    renderNotifications();
    updateNotificationBadge();
}

function updateNotificationBadge() {
    const unread = state.notifications.filter(n => !n.read).length;
    const notifBtn = document.getElementById('notifBtn');
    if (notifBtn) {
        notifBtn.innerHTML = unread > 0 ? '🔔' : '🔕';
        if (unread > 0) {
            notifBtn.classList.add('has-badge');
        } else {
            notifBtn.classList.remove('has-badge');
        }
    }
}

// ==================== ORDERS ====================
function renderOrders() {
    const container = document.getElementById('ordersContainer');
    
    if (state.orders.length === 0) {
        container.innerHTML = `
            <div class="orders-empty">
                <span>📦</span>
                <h3>No orders yet</h3>
                <p>Start shopping to see your orders here</p>
                <button class="btn-primary" onclick="scrollToSection('products')">Shop Now</button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = state.orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <span class="order-id">Order #${order.id.toString().slice(-6)}</span>
                    <span class="order-date">${new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
                <span class="order-status status-${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span>
            </div>
            <div class="order-items">
                ${order.items.map(item => {
                    const p = products.find(pr => pr.id === item.productId);
                    return `<div class="order-item"><span>${p.emoji} ${p.name} x${item.qty}</span><span>$${(p.price * item.qty).toFixed(2)}</span></div>`;
                }).join('')}
            </div>
            <div class="order-footer">
                <div class="order-total">Total: <span>$${order.total.toFixed(2)}</span></div>
                <div class="order-actions">
                    <button class="btn-outline btn-sm" onclick="reorder(${order.id})">Reorder</button>
                    <button class="btn-outline btn-sm" onclick="viewOrderDetail(${order.id})">Details</button>
                </div>
            </div>
        </div>
    `).join('');
}

function reorder(orderId) {
    const order = state.orders.find(o => o.id === orderId);
    if (order) {
        order.items.forEach(item => {
            addToCart(item.productId);
        });
        showToast('Items added to cart! Continue to checkout?', 'success');
    }
}

function viewOrderDetail(orderId) {
    const order = state.orders.find(o => o.id === orderId);
    if (!order) return;
    
    const total = order.items.reduce((sum, item) => {
        const p = products.find(pr => pr.id === item.productId);
        return sum + (p.price * item.qty);
    }, 0);
    
    document.getElementById('subscriptionModalBody').innerHTML = `
        <h2>Order #${order.id.toString().slice(-6)}</h2>
        <div class="order-detail">
            <p><strong>Date:</strong> ${new Date(order.createdAt).toLocaleString()}</p>
            <p><strong>Status:</strong> <span class="order-status status-${order.status}">${order.status}</span></p>
            <p><strong>Estimated Delivery:</strong> ${order.estimatedDelivery}</p>
            <hr>
            <h3>Items</h3>
            ${order.items.map(item => {
                const p = products.find(pr => pr.id === item.productId);
                return `<div class="order-detail-item"><span>${p.emoji} ${p.name} x${item.qty}</span><span>$${(p.price * item.qty).toFixed(2)}</span></div>`;
            }).join('')}
            <hr>
            <div class="order-total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
        </div>
        <button class="btn-primary btn-full" onclick="closeModal('subscriptionModal')">Close</button>
    `;
    openModal('subscriptionModal');
}

// ==================== SUBSCRIPTIONS ====================
function renderSubscriptions() {
    // Subscriptions are shown in orders
}

// ==================== PROFILE ====================
function openProfile() {
    if (!state.user) {
        openModal('loginModal');
        return;
    }
    
    document.getElementById('profileAvatar').textContent = (state.user.firstName?.[0] || '') + (state.user.lastName?.[0] || '');
    document.getElementById('profileName').textContent = `${state.user.firstName} ${state.user.lastName}`;
    document.getElementById('profileEmail').textContent = state.user.email;
    document.getElementById('profFirstName').value = state.user.firstName || '';
    document.getElementById('profLastName').value = state.user.lastName || '';
    document.getElementById('profEmail').value = state.user.email || '';
    document.getElementById('profPhone').value = state.profile?.phone || '';
    document.getElementById('profAddress').value = state.profile?.address || '';
    
    openModal('profileModal');
}

function saveProfile(e) {
    e.preventDefault();
    state.profile = {
        phone: document.getElementById('profPhone').value,
        address: document.getElementById('profAddress').value
    };
    if (state.user) {
        state.user.firstName = document.getElementById('profFirstName').value;
        state.user.lastName = document.getElementById('profLastName').value;
    }
    saveState();
    updateAuthUI();
    closeModal('profileModal');
    showToast('Profile updated!', 'success');
}

// ==================== REFILL REMINDERS ====================
function checkRefillReminders() {
    const today = new Date();
    state.subscriptions.forEach(sub => {
        if (sub.status !== 'active') return;
        const nextDelivery = new Date(sub.nextDelivery);
        const daysUntil = Math.ceil((nextDelivery - today) / (1000 * 60 * 60 * 24));
        if (daysUntil <= 3 && daysUntil >= 0) {
            showToast(`⏰ Refill reminder: ${daysUntil} day${daysUntil > 1 ? 's' : ''} until next delivery!`, 'success');
        }
    });
}

// ==================== MODALS ====================
function openModal(id) {
    document.getElementById(id).classList.add('active');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}

function switchLoginTab(tab) {
    document.querySelectorAll('.login-tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    
    if (tab === 'login') {
        document.getElementById('loginForm').style.display = 'block';
        document.getElementById('registerForm').style.display = 'none';
    } else {
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('registerForm').style.display = 'block';
    }
}

// ==================== TOAST ====================
function showToast(message, type = '') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = 'toast show ' + type;
    setTimeout(() => toast.className = 'toast', 3000);
}

// ==================== NAVIGATION ====================
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function closeMobileMenu() {
    document.getElementById('mobileMenuOverlay').classList.remove('active');
}

// ==================== EVENT LISTENERS ====================
function setupEventListeners() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.currentFilter = btn.dataset.filter;
            renderProducts(btn.dataset.filter);
        });
    });
    
    // Login button
    document.getElementById('loginBtn')?.addEventListener('click', () => openModal('loginModal'));
    
    // Cart button
    document.getElementById('cartBtn')?.addEventListener('click', () => openModal('cartModal'));
    
    // Notification button
    document.getElementById('notifBtn')?.addEventListener('click', () => openModal('notifModal'));
    
    // Wishlist button
    document.getElementById('wishlistBtn')?.addEventListener('click', () => openModal('wishlistModal'));
    
    // Profile button
    document.getElementById('profileBtn')?.addEventListener('click', () => openProfile());
    
    // Navbar scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
    
    // Close modals on overlay click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('active');
        });
    });
    
    // Mobile menu
    document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
        document.getElementById('mobileMenuOverlay').classList.toggle('active');
    });
    
    // Payment method toggle
    document.querySelectorAll('input[name="payment"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            const cardFields = document.getElementById('cardFields');
            cardFields.style.display = e.target.value === 'card' ? 'block' : 'none';
        });
    });
}

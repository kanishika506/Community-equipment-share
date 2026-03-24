// --- 1. SELECTIONS ---
const sidebar = document.getElementById('sidebar-content');
const tabBorrow = document.getElementById('tab-borrow');
const tabProvide = document.getElementById('tab-provide');
const mapContainer = document.getElementById('map-placeholder');

// --- 2. THE BRAIN (Logic Functions) ---

function showBorrowForm() {
    sidebar.innerHTML = `
        <h2>Get a machine</h2>
        <div class="input-group"><b>Location:</b> <input type="text" id="loc-search" placeholder="Pickup location"></div>
        <div class="input-group"><b>Equipment:</b> <input type="text" placeholder="Equipment type"></div>
        <div class="input-group"><b>Pickup date:</b> <input type="text" placeholder="Pickup now"></div>
        <div class="input-group"><b>For:</b> <input type="text" placeholder="For me"></div>
        <button class="search-btn" style="background: #008B8B;">Search</button>
    `;
    updateTabs('borrow');
}

function showProvideForm() {
    sidebar.innerHTML = `
        <h2>List equipment</h2>
        <div class="input-group"><b>Image:</b> <input type="text" placeholder="Image URL"></div>
        <div class="input-group)<b>Price:</b> <input type="number" placeholder="Price per hour"></div>
        <div class="input-group"><b>Location:</b> <input type="text" placeholder="Current location"></div>
        <div class="input-group"><b>Worker:</b> <input type="text" placeholder="With worker? (Yes/No)"></div>
        <button class="search-btn" style="background: #008B8B;">Post Listing</button>
    `;
    updateTabs('provide');
}

function updateTabs(active) {
    // Toggles the 'active' class based on the current selection
    tabBorrow.classList.toggle('active', active === 'borrow');
    tabProvide.classList.toggle('active', active === 'provide');
}

// --- 3. THE MAP ENGINE ---

// Center: Ludhiana, Punjab
const map = L.map('map-placeholder').setView([30.9010, 75.8573], 12);

// Adding Map Tiles (The visual skin of the map)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Adding a "Pin" (Marker) for a Tractor
const tractorMarker = L.marker([30.9100, 75.8600]).addTo(map);
tractorMarker.bindPopup("<b>John Deere 5050</b><br>₹500/hr");

// --- 4. INITIALIZATION & FIXES ---

// Map Resize Fix: Leaflet needs a "nudge" to realize the container size 
// because we are using CSS flexbox.
setTimeout(() => {
    map.invalidateSize();
}, 200);

// Set initial view
showBorrowForm();

// --- 5. LISTENERS ---
tabBorrow.onclick = showBorrowForm;
tabProvide.onclick = showProvideForm;
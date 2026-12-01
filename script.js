const phones = [
    {
        id: "iphone-16-pro-max",
        name: "iPhone 16 Pro Max",
        brand: "Apple",
        price: 1199,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60",
        specs: {
            display: '6.9" Super Retina XDR OLED, 120Hz',
            processor: "Apple A18 Pro",
            ram: "8 GB",
            storage: "256GB",
            battery: "4,685 mAh",
            charging: "45W Wired",
            antutu: "1,750,000"
        }
    },
    {
        id: "galaxy-s24-ultra",
        name: "Galaxy S24 Ultra",
        brand: "Samsung",
        price: 1299,
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&auto=format&fit=crop&q=60",
        specs: {
            display: '6.8" Dynamic AMOLED 2X, 120Hz',
            processor: "Snapdragon 8 Gen 3",
            ram: "12 GB",
            storage: "256GB",
            battery: "5,000 mAh",
            charging: "45W Wired",
            antutu: "1,820,000"
        }
    },
    {
        id: "pixel-9-pro-xl",
        name: "Pixel 9 Pro XL",
        brand: "Google",
        price: 1099,
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=60",
        specs: {
            display: '6.8" LTPO OLED, 120Hz',
            processor: "Google Tensor G4",
            ram: "16 GB",
            storage: "128GB",
            battery: "5,060 mAh",
            charging: "37W Wired",
            antutu: "1,150,000"
        }
    },
    {
        id: "iqoo-12-5g",
        name: "iQOO 12 5G",
        brand: "iQOO",
        price: 649,
        image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&auto=format&fit=crop&q=60",
        specs: {
            display: '6.78" LTPO AMOLED, 144Hz',
            processor: "Snapdragon 8 Gen 3",
            ram: "16 GB",
            storage: "256GB",
            battery: "5,000 mAh",
            charging: "120W FlashCharge",
            antutu: "2,100,000"
        }
    }
];

let selectedCompareIds = [];

// DOM Elements
const phoneGrid = document.getElementById('phoneGrid');
const searchInput = document.getElementById('searchInput');
const priceRange = document.getElementById('priceRange');
const priceVal = document.getElementById('priceVal');
const resultCount = document.getElementById('resultCount');
const compareTray = document.getElementById('compareTray');
const compareCount = document.getElementById('compareCount');
const trayItems = document.getElementById('trayItems');
const compareBtn = document.getElementById('compareBtn');
const compareModal = document.getElementById('compareModal');
const closeModal = document.getElementById('closeModal');
const modalBody = document.getElementById('modalBody');

// Render Phone Cards
function renderPhones() {
    const searchTerm = searchInput.value.toLowerCase();
    const maxPrice = Number(priceRange.value);
    const checkedBrands = Array.from(document.querySelectorAll('.brand-filter:checked')).map(cb => cb.value);

    const filtered = phones.filter(phone => {
        const matchesSearch = phone.name.toLowerCase().includes(searchTerm) || phone.brand.toLowerCase().includes(searchTerm);
        const matchesPrice = phone.price <= maxPrice;
        const matchesBrand = checkedBrands.length === 0 || checkedBrands.includes(phone.brand);
        return matchesSearch && matchesPrice && matchesBrand;
    });

    resultCount.textContent = `Showing ${filtered.length} devices`;
    phoneGrid.innerHTML = '';

    if (filtered.length === 0) {
        phoneGrid.innerHTML = `<p style="color: var(--text-muted)">No matching smartphones found.</p>`;
        return;
    }

    filtered.forEach(phone => {
        const isSelected = selectedCompareIds.includes(phone.id);
        const card = document.createElement('div');
        card.className = 'phone-card';
        card.innerHTML = `
            <div>
                <img src="${phone.image}" alt="${phone.name}" class="phone-img">
                <span class="phone-brand">${phone.brand}</span>
                <h4 class="phone-name">${phone.name}</h4>
                <div class="phone-price">$${phone.price}</div>
            </div>
            <button class="btn-compare ${isSelected ? 'active' : ''}" onclick="toggleCompare('${phone.id}')">
                ${isSelected ? 'Remove Compare' : '+ Add to Compare'}
            </button>
        `;
        phoneGrid.appendChild(card);
    });
}

// Toggle Phone in Comparison Tray
window.toggleCompare = function(id) {
    if (selectedCompareIds.includes(id)) {
        selectedCompareIds = selectedCompareIds.filter(item => item !== id);
    } else {
        if (selectedCompareIds.length >= 4) {
            alert("You can compare up to 4 devices simultaneously!");
            return;
        }
        selectedCompareIds.push(id);
    }
    updateTray();
    renderPhones();
}

// Update Bottom Compare Tray UI
function updateTray() {
    if (selectedCompareIds.length > 0) {
        compareTray.style.display = 'block';
    } else {
        compareTray.style.display = 'none';
    }

    compareCount.textContent = selectedCompareIds.length;
    compareBtn.disabled = selectedCompareIds.length < 2;

    trayItems.innerHTML = '';
    selectedCompareIds.forEach(id => {
        const phone = phones.find(p => p.id === id);
        const chip = document.createElement('div');
        chip.className = 'tray-chip';
        chip.textContent = phone.name;
        trayItems.appendChild(chip);
    });
}

// Open Comparison Modal Matrix
compareBtn.addEventListener('click', () => {
    const selectedPhones = selectedCompareIds.map(id => phones.find(p => p.id === id));
    
    let tableHTML = `<table class="comparison-table">
        <tr>
            <th>Specification</th>
            ${selectedPhones.map(p => `<th><strong>${p.name}</strong><br><span style="color:var(--accent)">$${p.price}</span></th>`).join('')}
        </tr>
        <tr>
            <th>Display</th>
            ${selectedPhones.map(p => `<td>${p.specs.display}</td>`).join('')}
        </tr>
        <tr>
            <th>Processor</th>
            ${selectedPhones.map(p => `<td>${p.specs.processor}</td>`).join('')}
        </tr>
        <tr>
            <th>RAM</th>
            ${selectedPhones.map(p => `<td>${p.specs.ram}</td>`).join('')}
        </tr>
        <tr>
            <th>Storage</th>
            ${selectedPhones.map(p => `<td>${p.specs.storage}</td>`).join('')}
        </tr>
        <tr>
            <th>Battery</th>
            ${selectedPhones.map(p => `<td>${p.specs.battery}</td>`).join('')}
        </tr>
        <tr>
            <th>Charging</th>
            ${selectedPhones.map(p => `<td>${p.specs.charging}</td>`).join('')}
        </tr>
        <tr>
            <th>AnTuTu Score</th>
            ${selectedPhones.map(p => `<td>${p.specs.antutu}</td>`).join('')}
        </tr>
    </table>`;

    modalBody.innerHTML = tableHTML;
    compareModal.style.display = 'flex';
});

closeModal.addEventListener('click', () => {
    compareModal.style.display = 'none';
});

// Event Listeners for Filters
searchInput.addEventListener('input', renderPhones);
priceRange.addEventListener('input', (e) => {
    priceVal.textContent = e.target.value;
    renderPhones();
});
document.querySelectorAll('.brand-filter').forEach(cb => {
    cb.addEventListener('change', renderPhones);
});

// Initial Render
renderPhones();
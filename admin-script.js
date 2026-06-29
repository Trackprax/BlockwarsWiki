// BLOCKWARS WIKI - ADMIN SCRIPT

// Initialize admin panel
document.addEventListener('DOMContentLoaded', () => {
    loadCards();
    loadImages();
});

// Switch between admin tabs
function switchAdminTab(tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.admin-tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));

    // Remove active from all buttons
    const buttons = document.querySelectorAll('.admin-tab');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Show selected tab
    const selectedTab = document.getElementById(tabName + '-tab');
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // Add active to clicked button
    event.target.classList.add('active');
}

// PAGE EDITOR FUNCTIONS
function loadPageForEdit() {
    const pageSelect = document.getElementById('pageSelect');
    const selectedPage = pageSelect.value;

    if (!selectedPage) {
        document.getElementById('page-editor').classList.add('hidden');
        return;
    }

    // Get page data from localStorage or use defaults
    const allPages = JSON.parse(localStorage.getItem('blockwarsPages')) || {};
    const pageData = allPages[selectedPage] || {
        title: selectedPage.replace('-', ' ').toUpperCase(),
        content: '',
        image: ''
    };

    document.getElementById('pageTitle').value = pageData.title;
    document.getElementById('pageContent').value = pageData.content;
    document.getElementById('pageImage').value = pageData.image;

    document.getElementById('page-editor').classList.remove('hidden');
}

function savePage() {
    const pageSelect = document.getElementById('pageSelect');
    const pageId = pageSelect.value;

    if (!pageId) {
        alert('Please select a page first');
        return;
    }

    const pageData = {
        title: document.getElementById('pageTitle').value,
        content: document.getElementById('pageContent').value,
        image: document.getElementById('pageImage').value
    };

    // Save to localStorage
    const allPages = JSON.parse(localStorage.getItem('blockwarsPages')) || {};
    allPages[pageId] = pageData;
    localStorage.setItem('blockwarsPages', JSON.stringify(allPages));

    // Show success message
    const message = document.getElementById('save-message');
    message.textContent = '✅ Page saved successfully!';
    setTimeout(() => {
        message.textContent = '';
    }, 3000);
}

// CARDS FUNCTIONS
function addCard() {
    const title = document.getElementById('cardTitle').value;
    const icon = document.getElementById('cardIcon').value || '🎮';
    const description = document.getElementById('cardDescription').value;
    const link = document.getElementById('cardLink').value;

    if (!title || !description) {
        alert('Please fill in all card fields');
        return;
    }

    // Get existing cards
    const cards = JSON.parse(localStorage.getItem('blockwarsCards')) || [];

    // Add new card
    const newCard = {
        id: Date.now(),
        title,
        icon,
        description,
        link
    };

    cards.push(newCard);
    localStorage.setItem('blockwarsCards', JSON.stringify(cards));

    // Clear form
    document.getElementById('cardTitle').value = '';
    document.getElementById('cardIcon').value = '';
    document.getElementById('cardDescription').value = '';

    // Refresh list
    loadCards();
}

function loadCards() {
    const cards = JSON.parse(localStorage.getItem('blockwarsCards')) || [];
    const cardsList = document.getElementById('cards-list');

    if (cards.length === 0) {
        cardsList.innerHTML = '<p style="color: #999;">No cards created yet. Create your first card above!</p>';
        return;
    }

    cardsList.innerHTML = cards.map(card => `
        <div class="card-item">
            <div class="card-item-info">
                <div class="card-item-title">${card.icon} ${card.title}</div>
                <div class="card-item-desc">${card.description} → Links to: ${card.link}</div>
            </div>
            <div class="card-item-actions">
                <button class="btn btn-danger" onclick="deleteCard(${card.id})">🗑️ Delete</button>
            </div>
        </div>
    `).join('');
}

function deleteCard(cardId) {
    if (!confirm('Are you sure you want to delete this card?')) return;

    let cards = JSON.parse(localStorage.getItem('blockwarsCards')) || [];
    cards = cards.filter(card => card.id !== cardId);
    localStorage.setItem('blockwarsCards', JSON.stringify(cards));
    loadCards();
}

// IMAGE FUNCTIONS
function uploadImage() {
    const fileInput = document.getElementById('imageFile');
    const file = fileInput.files[0];

    if (!file) {
        alert('Please select an image');
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert('Image is too large. Maximum size is 5MB');
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        const imageData = {
            id: Date.now(),
            name: file.name,
            data: e.target.result,
            size: file.size
        };

        // Get existing images
        const images = JSON.parse(localStorage.getItem('blockwarsImages')) || [];
        images.push(imageData);
        localStorage.setItem('blockwarsImages', JSON.stringify(images));

        // Show success message
        const message = document.getElementById('upload-message');
        message.textContent = '✅ Image uploaded successfully!';
        setTimeout(() => {
            message.textContent = '';
        }, 3000);

        // Clear input
        fileInput.value = '';

        // Refresh gallery
        loadImages();
    };

    reader.readAsDataURL(file);
}

function loadImages() {
    const images = JSON.parse(localStorage.getItem('blockwarsImages')) || [];
    const gallery = document.getElementById('images-gallery');

    if (images.length === 0) {
        gallery.innerHTML = '<p style="color: #999; grid-column: 1/-1;">No images uploaded yet. Upload your first image above!</p>';
        return;
    }

    gallery.innerHTML = images.map(image => `
        <div class="image-item">
            <img src="${image.data}" alt="${image.name}">
            <div class="image-item-name">${image.name}</div>
            <div style="padding: 8px; text-align: center;">
                <button class="btn btn-danger" style="width: 100%;" onclick="deleteImage(${image.id})">🗑️</button>
            </div>
        </div>
    `).join('');
}

function deleteImage(imageId) {
    if (!confirm('Are you sure you want to delete this image?')) return;

    let images = JSON.parse(localStorage.getItem('blockwarsImages')) || [];
    images = images.filter(image => image.id !== imageId);
    localStorage.setItem('blockwarsImages', JSON.stringify(images));
    loadImages();
}

// Copy image URL to clipboard (future feature)
function copyImageUrl(imageId) {
    const images = JSON.parse(localStorage.getItem('blockwarsImages')) || [];
    const image = images.find(img => img.id === imageId);
    
    if (image) {
        navigator.clipboard.writeText(image.data);
        alert('Image URL copied to clipboard!');
    }
}
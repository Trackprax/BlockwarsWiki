// BLOCKWARS WIKI - MAIN SCRIPT

// Load page content
function loadPage(pageId) {
    const pages = {
        'getting-started': {
            title: 'Getting Started',
            content: 'Welcome to Blockwars! This guide will help you get started with your first match and learn the basic controls.',
            image: 'https://via.placeholder.com/800x400?text=Getting+Started'
        },
        'controls': {
            title: 'Controls',
            content: 'Learn all the controls you need to master Blockwars and become a pro player.',
            image: 'https://via.placeholder.com/800x400?text=Controls'
        },
        'tips-tricks': {
            title: 'Tips & Tricks',
            content: 'Advanced strategies and tips from experienced Blockwars players.',
            image: 'https://via.placeholder.com/800x400?text=Tips+and+Tricks'
        },
        'weapons': {
            title: 'Weapons',
            content: 'Explore all available weapons in Blockwars. Each weapon has unique abilities and stats.',
            image: 'https://via.placeholder.com/800x400?text=Weapons'
        },
        'armor': {
            title: 'Armor',
            content: 'Armor provides protection in combat. Learn about different armor types and their benefits.',
            image: 'https://via.placeholder.com/800x400?text=Armor'
        },
        'kits': {
            title: 'Kits',
            content: 'Kits are pre-selected loadouts. Choose the right kit for your playstyle.',
            image: 'https://via.placeholder.com/800x400?text=Kits'
        },
        'maps': {
            title: 'Maps',
            content: 'Blockwars features multiple maps with different strategies and layouts.',
            image: 'https://via.placeholder.com/800x400?text=Maps'
        },
        'ore-locations': {
            title: 'Ore Locations',
            content: 'Find valuable ore locations on each map to gain resources and advantages.',
            image: 'https://via.placeholder.com/800x400?text=Ore+Locations'
        },
        'team-play': {
            title: 'Team Play',
            content: 'Coordinate with your squad and use teamwork to dominate the battlefield.',
            image: 'https://via.placeholder.com/800x400?text=Team+Play'
        }
    };

    const page = pages[pageId] || pages['getting-started'];
    const contentDiv = document.getElementById('page-content');
    
    if (contentDiv) {
        contentDiv.innerHTML = `
            <h2>${page.title}</h2>
            <img src="${page.image}" alt="${page.title}" style="width: 100%; max-height: 400px; object-fit: cover; border: 2px solid #ff0000; border-radius: 5px; margin-bottom: 20px;">
            <p>${page.content}</p>
        `;
        window.scrollTo(0, 0);
    }
}

// Search functionality
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.querySelector('.search-btn');

    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch();
        });
    }
});

function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.toLowerCase().trim();

    if (!query) return;

    const pages = ['getting-started', 'controls', 'tips-tricks', 'weapons', 'armor', 'kits', 'maps', 'ore-locations', 'team-play'];
    const pageData = {
        'getting-started': ['getting', 'started', 'start', 'begin', 'first'],
        'controls': ['controls', 'keys', 'keyboard', 'keybinds'],
        'tips-tricks': ['tips', 'tricks', 'advanced', 'strategy'],
        'weapons': ['weapon', 'gun', 'sword', 'tool', 'equipment'],
        'armor': ['armor', 'protection', 'defense', 'protect'],
        'kits': ['kit', 'loadout', 'build', 'preset'],
        'maps': ['map', 'level', 'arena', 'location'],
        'ore-locations': ['ore', 'location', 'resources', 'minerals'],
        'team-play': ['team', 'squad', 'teamwork', 'coop', 'multiplayer']
    };

    for (let [page, keywords] of Object.entries(pageData)) {
        if (keywords.some(keyword => query.includes(keyword))) {
            loadPage(page);
            return;
        }
    }

    alert(`No page found for "${searchInput.value}". Try searching for: Weapons, Armor, Maps, Controls, Tips & Tricks`);
}
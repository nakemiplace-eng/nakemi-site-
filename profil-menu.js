// profile-menu.js - Gestion du menu profil

document.addEventListener('DOMContentLoaded', function() {
    // Initialisation
    loadUserData();
    setupEventListeners();
    
    // Animation popcorn
    animatePopcorn();
});

// Charger les données utilisateur
function loadUserData() {
    // Récupérer depuis localStorage ou API
    const user = JSON.parse(localStorage.getItem('user')) || {
        name: 'Jean Cinephile',
        email: 'jean@cinephile.com',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
    };
    
    // Mettre à jour l'affichage
    document.getElementById('userDisplayName').textContent = user.name;
    document.getElementById('userAvatar').src = user.avatar;
}

// Gestion des événements
function setupEventListeners() {
    // Changement de langue
    document.getElementById('languageSelect').addEventListener('change', function(e) {
        changeLanguage(e.target.value);
    });
    
    // Changement de thème
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            changeTheme(this.dataset.theme);
        });
    });
    
    // Gestion du menu actif
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('click', function(e) {
            if (this.href && !this.classList.contains('sub-item')) {
                // Retirer active de tous
                document.querySelectorAll('.menu-item').forEach(i => {
                    i.classList.remove('active');
                });
                // Ajouter active à celui cliqué
                this.classList.add('active');
                
                // Si c'est un lien normal, pas besoin de JS
                if (this.getAttribute('href').startsWith('http') || 
                    this.getAttribute('href').includes('.html')) {
                    return; // Laisse le navigateur gérer
                }
                
                // Sinon, charger le contenu dynamiquement
                e.preventDefault();
                loadContent(this);
            }
        });
    });
    
    // Switch notifications
    document.querySelector('.toggle-switch input').addEventListener('change', function() {
        const label = document.querySelector('.toggle-label');
        label.textContent = this.checked ? 'Activées' : 'Désactivées';
    });
}

// Changer d'avatar
function changeAvatar() {
    // En vrai, tu voudras uploader une image
    // Pour l'exemple, on change aléatoirement
    const avatars = [
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
        'https://images.unsplash.com/photo-1527980965255-d3b416303d12?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
        'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
    ];
    
    const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];
    document.getElementById('userAvatar').src = randomAvatar;
    
    // Notification
    showNotification('Avatar mis à jour !', 'success');
}

// Changer la langue
function changeLanguage(lang) {
    const languages = {
        'fr': 'Français',
        'en': 'English',
        'es': 'Español',
        'de': 'Deutsch',
        'ja': '日本語'
    };
    
    showNotification(`Langue changée : ${languages[lang]}`, 'info');
    
    // Ici, tu enregistrerais la préférence
    localStorage.setItem('language', lang);
}

// Changer le thème
function changeTheme(theme) {
    // Retirer active de tous les boutons
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Ajouter active au bouton cliqué
    document.querySelector(`[data-theme="${theme}"]`).classList.add('active');
    
    // Appliquer le thème au body
    document.body.className = `theme-${theme}`;
    
    showNotification(`Thème ${theme} activé`, 'info');
    
    // Sauvegarder la préférence
    localStorage.setItem('theme', theme);
}

// Déconnexion
function logout() {
    if (confirm('Es-tu sûr de vouloir te déconnecter ?')) {
        // Ici, tu ferais appel à ton API de déconnexion
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        
        showNotification('Déconnexion réussie', 'success');
        
        // Redirection après 1 seconde
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }
}

// Animation popcorn
function animatePopcorn() {
    const popcorns = document.querySelectorAll('.popcorn-animation i, .popcorn-animation-bottom i');
    
    popcorns.forEach((popcorn, index) => {
        popcorn.style.animationDelay = `${index * 0.2}s`;
    });
}

// Notification simple
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#2ed573' : 
                     type === 'error' ? '#e50914' : '#4a90e2'};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Ajouter l'animation CSS pour les notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Charger le contenu dynamique (optionnel)
function loadContent(menuItem) {
    const content = document.getElementById('mainContent');
    const title = menuItem.querySelector('h3').textContent;
    
    content.innerHTML = `
        <div class="content-header">
            <h2>${title}</h2>
            <p>Contenu de ${title.toLowerCase()} en chargement...</p>
        </div>
        <div class="loader"></div>
    `;
    
    // Simuler un chargement
    setTimeout(() => {
        content.innerHTML = `
            <div class="content-loaded">
                <h2>${title}</h2>
                <p>Contenu de ${title.toLowerCase()} chargé avec succès !</p>
                <p>Cette fonctionnalité est en développement.</p>
                <button onclick="window.location.href='${menuItem.href}'" class="btn-cinema">
                    Voir la page complète
                </button>
            </div>
        `;
    }, 1000);
}
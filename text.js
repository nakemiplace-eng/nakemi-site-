// Script pour les interactions de base
document.addEventListener('DOMContentLoaded', function() {
    // Gestion des clics sur les boutons "J'aime"
    const likeButtons = document.querySelectorAll('.post-action-btn');
    
    likeButtons.forEach(button => {
        if (button.textContent.includes('J\'aime')) {
            button.addEventListener('click', function() {
                const icon = this.querySelector('i');
                const postStats = this.closest('.post-container').querySelector('.reactions span');
                
                if (icon.classList.contains('fa-thumbs-up')) {
                    icon.classList.remove('fa-thumbs-up');
                    icon.classList.add('fa-thumbs-up', 'fas');
                    this.innerHTML = '<i class="fas fa-thumbs-up"></i> J\'aime';
                    
                    // Incrémenter le compteur
                    let count = parseInt(postStats.textContent);
                    postStats.textContent = count + 1;
                }
            });
        }
    });
    
    // Gestion du clic sur la zone de statut
    const statusInput = document.querySelector('.status-input');
    if (statusInput) {
        statusInput.addEventListener('click', function() {
            alert('Zone de création de publication. Cette fonctionnalité serait implémentée dans une version complète.');
        });
    }
    
    // Gestion des clics sur les photos
    const photoItems = document.querySelectorAll('.photo-item, .image-placeholder');
    photoItems.forEach(item => {
        item.addEventListener('click', function() {
            alert('Galerie photo. Cette fonctionnalité serait implémentée dans une version complète.');
        });
    });
    
    // Gestion du clic sur l'avatar du profil
    const profilePic = document.querySelector('.profile-pic');
    if (profilePic) {
        profilePic.addEventListener('click', function() {
            alert('Menu profil. Cette fonctionnalité serait implémentée dans une version complète.');
        });
    }
    
    // Simulation du chargement de nouvelles publications
    console.log('Interface nakemi chargée avec succès!');
});
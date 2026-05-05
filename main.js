 // Charger les catégories avec optimisation
function chargerCategories() {
    const grid = document.getElementById('categoryGrid');
    if (!grid) return;

    // Utiliser DocumentFragment pour de meilleures performances
    const fragment = document.createDocumentFragment();

    categories.forEach(cat => {
        const card = document.createElement('div');
        card.className = 'category-card';
        card.onclick = () => rechercherParCategorie(cat.name);
        card.innerHTML = `
            <i class="fas ${cat.icon}" aria-hidden="true"></i>
            <h4>${cat.name}</h4>
            <p>${cat.count} professionnels</p>
        `;
        fragment.appendChild(card);
    });

    grid.appendChild(fragment);
}

// Charger les prestataires récents avec optimisation
function chargerPrestatairesRecents() {
    const grid = document.getElementById('prestataireGrid');
    if (!grid) return;

    const tous = getTousPrestataires();
    const fragment = document.createDocumentFragment();

    // Limiter à 6 prestataires et utiliser slice pour éviter de modifier l'array original
    tous.slice(0, 6).forEach(presta => {
        const card = document.createElement('div');
        card.className = 'prestataire-card';
        card.onclick = () => voirProfil(presta.id);
        card.innerHTML = `
            <img src="${presta.image}" alt="Photo de ${presta.name}" loading="lazy">
            <h4>${presta.name}</h4>
            <div class="rating">⭐ ${presta.rating}/5</div>
            <div class="price">${presta.price}€/h</div>
            <small>📍 ${presta.location}</small>
            <small>🔧 ${presta.category}</small>
        `;
        fragment.appendChild(card);
    });

    grid.appendChild(fragment);
}

// Rechercher
function rechercherParCategorie(categorie) {
    localStorage.setItem('igtech_search_category', categorie);
    window.location.href = 'pages/prestataires.html';
}

// Recherche optimisée avec validation
function rechercher() {
    const serviceInput = document.getElementById('searchService');
    const locationInput = document.getElementById('searchLocation');

    if (!serviceInput || !locationInput) return;

    const service = serviceInput.value.trim();
    const location = locationInput.value.trim();

    if (!service && !location) {
        // Afficher un message d'aide au lieu d'une alerte
        const helpText = document.getElementById('searchHelp');
        if (helpText) {
            helpText.style.display = 'block';
            helpText.textContent = 'Veuillez saisir au moins un service ou une localisation.';
            setTimeout(() => helpText.style.display = 'none', 3000);
        }
        return;
    }

    // Sauvegarder la recherche
    localStorage.setItem('igtech_search', JSON.stringify({ service, location }));

    // Redirection
    window.location.href = 'pages/prestataires.html';
}

// Voir profil
function voirProfil(id) {
    localStorage.setItem('igtech_prestataire_id', id);
    window.location.href = 'pages/profil.html';
}

// Contacter un prestataire avec validation améliorée
function contacterPrestataire(prestataireId, message, clientNom) {
    // Validation des paramètres
    if (!prestataireId || !message || !clientNom) {
        console.error('Paramètres manquants pour contacterPrestataire');
        return false;
    }

    const tous = getTousPrestataires();
    const presta = tous.find(p => p.id == prestataireId);

    if (!presta) {
        console.error('Prestataire non trouvé:', prestataireId);
        return false;
    }

    const messageTrim = message.trim();
    if (!messageTrim) {
        console.warn('Message vide');
        return false;
    }

    const demande = {
        prestataireId: presta.id,
        prestataireNom: presta.name,
        prestatairePhone: presta.phone,
        clientNom: clientNom.trim(),
        message: messageTrim,
        status: "en_attente"
    };

    try {
        sauvegarderDemande(demande);
        console.log('Demande sauvegardée:', demande);
        return true;
    } catch (error) {
        console.error('Erreur lors de la sauvegarde:', error);
        return false;
    }
}

// Afficher les détails du prestataire sur la page profil
function afficherProfil() {
    const id = localStorage.getItem('igtech_prestataire_id');
    if (!id) {
        window.location.href = 'prestataires.html';
        return;
    }
    
    const tous = getTousPrestataires();
    const presta = tous.find(p => p.id == parseInt(id));
    if (!presta) {
        document.body.innerHTML = "<h2 style='text-align:center;margin-top:50px'>❌ Prestataire non trouvé</h2><p style='text-align:center'><a href='prestataires.html'>Retour à la liste</a></p>";
        return;
    }
    
    document.getElementById('profilName').textContent = presta.name;
    document.getElementById('profilCategory').textContent = presta.category;
    document.getElementById('profilRating').innerHTML = `⭐ ${presta.rating}/5`;
    document.getElementById('profilPrice').textContent = `${presta.price}€/heure`;
    document.getElementById('profilLocation').textContent = presta.location;
    document.getElementById('profilPhone').innerHTML = `<i class="fas fa-phone"></i> ${presta.phone}`;
    document.getElementById('profilEmail').innerHTML = `<i class="fas fa-envelope"></i> ${presta.email}`;
    document.getElementById('profilDesc').textContent = presta.description;
    document.getElementById('profilExp').textContent = presta.experience;
    document.getElementById('profilVerified').innerHTML = presta.verified ? '✅ Vérifié' : '⏳ En cours de vérification';
    document.getElementById('profilImage').src = presta.image;
    document.getElementById('profilImage').alt = presta.name;
    
    // Stocker l'ID pour l'envoi
    document.getElementById('prestataireId').value = presta.id;
}

// Envoyer message depuis page profil avec meilleure UX
function envoyerMessageDepuisProfil() {
    const id = document.getElementById('prestataireId').value;
    const clientName = document.getElementById('clientName').value.trim();
    const message = document.getElementById('clientMessage').value.trim();

    // Validation côté client
    if (!clientName) {
        afficherMessageErreur('Veuillez entrer votre nom.');
        return;
    }

    if (!message) {
        afficherMessageErreur('Veuillez écrire un message.');
        return;
    }

    // Essayer d'envoyer
    if (contacterPrestataire(id, message, clientName)) {
        afficherMessageSucces('Demande envoyée avec succès !');
        // Réinitialiser le formulaire
        document.getElementById('clientName').value = '';
        document.getElementById('clientMessage').value = '';
    } else {
        afficherMessageErreur('Erreur lors de l\'envoi. Veuillez réessayer.');
    }
}

// Fonctions utilitaires pour les messages
function afficherMessageSucces(message) {
    afficherMessage(message, 'success');
}

function afficherMessageErreur(message) {
    afficherMessage(message, 'error');
}

function afficherMessage(message, type) {
    // Créer un élément de notification temporaire
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem;
        border-radius: 8px;
        color: white;
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        z-index: 10000;
        max-width: 300px;
    `;

    document.body.appendChild(notification);

    // Supprimer après 3 secondes
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Initialisation optimisée
document.addEventListener('DOMContentLoaded', function() {
    // Charger les données de base
    chargerCategories();
    chargerPrestatairesRecents();

    // Configuration des événements
    const btnSearch = document.getElementById('btnSearch');
    if (btnSearch) {
        btnSearch.addEventListener('click', rechercher);
    }

    // Gestion des pages spécifiques
    if (document.getElementById('profilName')) {
        afficherProfil();
    }

    if (document.getElementById('demandesList')) {
        afficherDashboard();
    }

    // Gestion du formulaire de recherche (touche Entrée)
    const searchInputs = document.querySelectorAll('#searchService, #searchLocation');
    searchInputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                rechercher();
            }
        });
    });
});

// Dashboard
function afficherDashboard() {
    const demandesList = document.getElementById('demandesList');
    if (!demandesList) return;
    
    if (demandes.length === 0) {
        demandesList.innerHTML = "<p style='text-align:center;padding:2rem'>Aucune demande pour le moment</p>";
        return;
    }
    
    demandesList.innerHTML = demandes.map(d => `
        <div class="demande-item">
            <strong>${d.prestataireNom}</strong><br>
            Client: ${d.clientNom}<br>
            Message: "${d.message}"<br>
            Date: ${new Date(d.date).toLocaleDateString()}<br>
            <span class="status status-${d.status.replace('_', '-')}">${d.status === 'en_attente' ? '⏳ En attente' : d.status === 'accepte' ? '✅ Accepté' : '❌ Refusé'}</span>
        </div>
    `).join('');
}

// Fonction pour devenir prestataire avec validation améliorée
function devenirPrestataire(event) {
    event.preventDefault();

    const formData = {
        name: document.getElementById('prestaName').value.trim(),
        category: document.getElementById('prestaCategory').value,
        price: parseInt(document.getElementById('prestaPrice').value),
        location: document.getElementById('prestaLocation').value.trim(),
        phone: document.getElementById('prestaPhone').value.trim(),
        email: document.getElementById('prestaEmail').value.trim(),
        description: document.getElementById('prestaDesc').value.trim(),
        experience: document.getElementById('prestaExp').value.trim()
    };

    // Récupérer les fichiers
    const photoInput = document.getElementById('prestaPhoto');
    const idCardInput = document.getElementById('prestaIdCard');

    if (!photoInput || !idCardInput) {
        afficherMessageErreur('Erreur: champs de fichiers manquants.');
        return;
    }

    const photoFile = photoInput.files[0];
    const idCardFile = idCardInput.files[0];

    // Validation des fichiers
    const erreursFichiers = validerFichiers(photoFile, idCardFile);
    if (erreursFichiers.length > 0) {
        afficherMessageErreur(erreursFichiers.join('<br>'));
        return;
    }

    // Validation du formulaire
    const erreurs = validerFormulairePrestataire(formData);
    if (erreurs.length > 0) {
        afficherMessageErreur(erreurs.join('<br>'));
        return;
    }

    // Traiter les fichiers et créer le prestataire
    traiterFichiersEtCreerPrestataire(formData, photoFile, idCardFile);
}

// Validation du formulaire prestataire
function validerFormulairePrestataire(data) {
    const erreurs = [];

    if (!data.name || data.name.length < 2) {
        erreurs.push('Le nom doit contenir au moins 2 caractères.');
    }

    if (!data.category) {
        erreurs.push('Veuillez sélectionner une catégorie.');
    }

    if (!data.price || data.price < 10 || data.price > 500) {
        erreurs.push('Le tarif horaire doit être entre 10€ et 500€.');
    }

    if (!data.location || data.location.length < 2) {
        erreurs.push('La ville doit contenir au moins 2 caractères.');
    }

    const phoneRegex = /^(\+225|0)[0-9]{8,9}$/;
    if (!data.phone || !phoneRegex.test(data.phone)) {
        erreurs.push('Le numéro de téléphone doit être au format ivoirien (+225XXXXXXXXX ou 0XXXXXXXXX).');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        erreurs.push('L\'adresse email n\'est pas valide.');
    }

    if (!data.description || data.description.length < 10) {
        erreurs.push('La description doit contenir au moins 10 caractères.');
    }

    return erreurs;
}

// Validation des fichiers
function validerFichiers(photoFile, idCardFile) {
    const erreurs = [];

    // Validation de la photo de profil
    if (!photoFile) {
        erreurs.push('Veuillez sélectionner une photo de profil.');
    } else {
        const photoTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
        if (!photoTypes.includes(photoFile.type)) {
            erreurs.push('La photo de profil doit être au format JPG, PNG ou GIF.');
        }
        if (photoFile.size > 5 * 1024 * 1024) { // 5MB max
            erreurs.push('La photo de profil ne doit pas dépasser 5MB.');
        }
    }

    // Validation de la carte d'identité
    if (!idCardFile) {
        erreurs.push('Veuillez télécharger votre carte d\'identité.');
    } else {
        const idCardTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'application/pdf'];
        if (!idCardTypes.includes(idCardFile.type)) {
            erreurs.push('La carte d\'identité doit être au format JPG, PNG, GIF ou PDF.');
        }
        if (idCardFile.size > 10 * 1024 * 1024) { // 10MB max
            erreurs.push('La carte d\'identité ne doit pas dépasser 10MB.');
        }
    }

    return erreurs;
}

// Traiter les fichiers et créer le prestataire
function traiterFichiersEtCreerPrestataire(formData, photoFile, idCardFile) {
    // Convertir les fichiers en base64
    const promises = [
        convertirFichierEnBase64(photoFile),
        convertirFichierEnBase64(idCardFile)
    ];

    Promise.all(promises)
        .then(([photoBase64, idCardBase64]) => {
            const nouveauPresta = {
                ...formData,
                rating: 5.0,
                image: photoBase64, // La photo de profil devient l'image du prestataire
                photoProfil: photoBase64,
                carteIdentite: idCardBase64,
                available: true,
                verified: false,
                dateInscription: new Date().toISOString(),
                status: 'en_attente_verification'
            };

            try {
                ajouterPrestataire(nouveauPresta);
                afficherMessageSucces('Félicitations ! Votre inscription a été envoyée avec vos documents. Un administrateur les vérifiera sous 48h.');
                setTimeout(() => {
                    window.location.href = "../index.html";
                }, 3000);
            } catch (error) {
                console.error('Erreur lors de l\'inscription:', error);
                afficherMessageErreur('Erreur lors de l\'inscription. Veuillez réessayer.');
            }
        })
        .catch(error => {
            console.error('Erreur lors du traitement des fichiers:', error);
            afficherMessageErreur('Erreur lors du traitement des fichiers. Veuillez réessayer.');
        });
}

// Convertir un fichier en base64
function convertirFichierEnBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

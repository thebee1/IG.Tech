 // Catégories disponibles
const categories = [
    { id: 1, name: "Plombier", icon: "fa-wrench", count: 12 },
    { id: 2, name: "Electricien", icon: "fa-bolt", count: 8 },
    { id: 3, name: "Mécanicien", icon: "fa-car", count: 6 },
    { id: 4, name: "Informaticien", icon: "fa-laptop-code", count: 15 },
    { id: 5, name: "Développeur Web", icon: "fa-globe", count: 10 },
    { id: 6, name: "Développeur Logiciel", icon: "fa-code", count: 7 },
    { id: 7, name: "Maçon", icon: "fa-hard-hat", count: 9 },
    { id: 8, name: "Jardinier", icon: "fa-leaf", count: 5 },
    { id: 9, name: "Peintre", icon: "fa-paint-brush", count: 4 },
    { id: 10, name: "Serrurier", icon: "fa-lock", count: 6 },
    { id: 11, name: "Menuisier", icon: "fa-cube", count: 5 },
    { id: 12, name: "Carreleur", icon: "fa-border-all", count: 4 }
];

// Prestataires (artisans/marchands)
const prestataires = [
    {
        id: 1,
        name: "Jean Dupont",
        category: "Plombier",
        rating: 4.8,
        price: 45,
        location: "Abidjan - Cocody",
        phone: "+225 0707070707",
        email: "jean@plomberie.ci",
        description: "Plombier professionnel depuis 15 ans. Urgences 24/7. Installation et dépannage.",
        image: "https://randomuser.me/api/portraits/men/1.jpg",
        available: true,
        experience: "15 ans",
        verified: true
    },
    {
        id: 2,
        name: "Marie Legrand",
        category: "Electricien",
        rating: 4.9,
        price: 55,
        location: "Abidjan - Plateau",
        phone: "+225 0788888888",
        email: "marie@electricite.ci",
        description: "Installation électrique complète, dépannage, certification. Travaux neufs et rénovation.",
        image: "https://randomuser.me/api/portraits/women/2.jpg",
        available: true,
        experience: "10 ans",
        verified: true
    },
    {
        id: 3,
        name: "Amadou Koné",
        category: "Développeur Web",
        rating: 5.0,
        price: 80,
        location: "Abidjan - Marcory",
        phone: "+225 0555555555",
        email: "amadou@devweb.ci",
        description: "Création de sites vitrines, e-commerce, applications web. Référencement SEO.",
        image: "https://randomuser.me/api/portraits/men/3.jpg",
        available: true,
        experience: "8 ans",
        verified: true
    },
    {
        id: 4,
        name: "Sophie Martin",
        category: "Informaticien",
        rating: 4.7,
        price: 60,
        location: "Abidjan - Yopougon",
        phone: "+225 0699999999",
        email: "sophie@info.ci",
        description: "Réparation PC, Mac, dépannage à domicile. Installation réseau. Dépannage urgent.",
        image: "https://randomuser.me/api/portraits/women/4.jpg",
        available: true,
        experience: "7 ans",
        verified: true
    },
    {
        id: 5,
        name: "Ibrahim Touré",
        category: "Maçon",
        rating: 4.6,
        price: 70,
        location: "Abidjan - Anyama",
        phone: "+225 0777777777",
        email: "ibrahim@macons.ci",
        description: "Travaux de maçonnerie générale, rénovation, construction de maisons.",
        image: "https://randomuser.me/api/portraits/men/5.jpg",
        available: true,
        experience: "20 ans",
        verified: true
    },
    {
        id: 6,
        name: "Thomas Leroy",
        category: "Mécanicien",
        rating: 4.8,
        price: 50,
        location: "Abidjan - Treichville",
        phone: "+225 0688888888",
        email: "thomas@mecanique.ci",
        description: "Réparation automobile, vidange, diagnostic électronique. Toutes marques.",
        image: "https://randomuser.me/api/portraits/men/6.jpg",
        available: true,
        experience: "12 ans",
        verified: true
    },
    {
        id: 7,
        name: "Fatou Diop",
        category: "Peintre",
        rating: 4.9,
        price: 40,
        location: "Dakar - Mermoz",
        phone: "+221 771234567",
        email: "fatou@peinture.sn",
        description: "Peinture intérieure/extérieure, pose de papier peint. Finitions soignées.",
        image: "https://randomuser.me/api/portraits/women/7.jpg",
        available: true,
        experience: "8 ans",
        verified: true
    },
    {
        id: 8,
        name: "Koffi Yao",
        category: "Jardinier",
        rating: 4.5,
        price: 35,
        location: "Abidjan - Riviera",
        phone: "+225 0666666666",
        email: "koffi@jardin.ci",
        description: "Entretien de jardins, tonte, taille d'arbres, création d'espaces verts.",
        image: "https://randomuser.me/api/portraits/men/8.jpg",
        available: true,
        experience: "6 ans",
        verified: false
    },
    {
        id: 9,
        name: "Alain Konan",
        category: "Développeur Logiciel",
        rating: 4.9,
        price: 90,
        location: "Abidjan - Deux Plateaux",
        phone: "+225 0543212345",
        email: "alain@devlogiciel.ci",
        description: "Création de logiciels sur mesure, applications desktop et mobiles.",
        image: "https://randomuser.me/api/portraits/men/9.jpg",
        available: true,
        experience: "10 ans",
        verified: true
    },
    {
        id: 10,
        name: "Mamadou Diallo",
        category: "Serrurier",
        rating: 4.7,
        price: 50,
        location: "Abidjan - Adjamé",
        phone: "+225 0588888888",
        email: "mamadou@serrurier.ci",
        description: "Ouverture de porte, changement de serrure, installation de porte blindée.",
        image: "https://randomuser.me/api/portraits/men/10.jpg",
        available: true,
        experience: "14 ans",
        verified: true
    }
];

// Gestion des demandes
let demandes = JSON.parse(localStorage.getItem('igtech_demandes')) || [];
let prestatairesInscrits = JSON.parse(localStorage.getItem('igtech_prestataires')) || [];

function sauvegarderDemande(demande) {
    demande.id = Date.now();
    demande.date = new Date().toISOString();
    demandes.push(demande);
    localStorage.setItem('igtech_demandes', JSON.stringify(demandes));
    return demande;
}

function ajouterPrestataire(prestataire) {
    prestataire.id = prestataires.length + prestatairesInscrits.length + 1;
    prestatairesInscrits.push(prestataire);
    localStorage.setItem('igtech_prestataires', JSON.stringify(prestatairesInscrits));
}

function getTousPrestataires() {
    return [...prestataires, ...prestatairesInscrits];
}

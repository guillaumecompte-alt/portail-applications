/*
 * Catalogue du portail.
 * Pour ajouter une application, duplique un objet et renseigne :
 * id, name, description, url, category, icon, accent.
 *
 * Catégories utilisées par les filtres : Éducation, Productivité, Création.
 * Les URL ci-dessous sont les adresses Workers des applications déployées.
 */
window.PORTAL_APPS = [
  {
    id: "rotations",
    name: "Réviser les rotations",
    description: "Quatre séries de 10 questions notées pour réviser les rotations : faire tourner une figure, tourner point par point, construire l'image sur quadrillage (90°) et sur quadrillage isométrique (60°, 120°, 180°), avec animation de la correction.",
    url: "https://rotations.outilotheque.fr/",
    folder: "maths",
    category: "Éducation",
    icon: "rotation",
    accent: "#7f9cff"
  },
  {
    id: "dictees-amenagees",
    name: "Dictées aménagées",
    description: "Prépare des dictées à trous pour les élèves PAP ou DYS : trois orthographes proposées par mot, l'élève entoure la bonne et la recopie. Export PDF de la fiche élève et du corrigé.",
    url: "https://dictee.outilotheque.fr/",
    category: "Éducation",
    icon: "dictation",
    accent: "#9db5ff"
  },
  {
    id: "circuits",
    name: "Schémas électriques",
    description: "Trace des circuits électriques sur une feuille à grands carreaux : générateur, lampes, interrupteurs, fils en angle droit. Export PNG prêt à coller dans Word.",
    url: "https://circuits.outilotheque.fr/",
    category: "Éducation",
    icon: "circuit",
    accent: "#ffcf5c"
  },
  {
    id: "calcul-litteral",
    name: "Calcul littéral",
    description: "Entraîne-toi sur téléphone à réduire, développer et factoriser avec un pavé de saisie adapté (x², y², parenthèses…) : 8 questions renouvelées à chaque session, 4 niveaux et une note sur 20 à la fin.",
    url: "https://calcul.outilotheque.fr/",
    folder: "maths",
    category: "Éducation",
    icon: "calculator",
    accent: "#78b7ff"
  },
  {
    id: "calendrier-de-noel",
    name: "Calendrier de l'Avent",
    description: "Un calendrier de l'Avent à projeter en classe : chaque jour une énigme mathématique, des lettres et des indices à collecter, puis le coffre de Noël à ouvrir avec les mots de passe.",
    url: "https://calendrierdenoel.outilotheque.fr/",
    folder: "maths",
    category: "Éducation",
    icon: "calendar",
    accent: "#ff777f"
  },
  {
    id: "flashcards",
    name: "Flashcards",
    description: "Crée des cartes question / réponse par classe et par chapitre, puis partage-les avec un lien court ou un QR code : les élèves révisent sur téléphone ou tablette et revoient leurs erreurs.",
    url: "https://flashcards.outilotheque.fr/",
    category: "Éducation",
    icon: "cards",
    accent: "#69d9c3"
  },
  {
    id: "derouleur-de-cercle",
    name: "Dérouleur de cercle",
    description: "Fais rouler un cercle le long d'une règle graduée et mesure la longueur d'un tour complet : on découvre que la circonférence vaut π × diamètre. Export PDF des fiches élève et corrigé.",
    url: "https://derouleurdecercle.outilotheque.fr/",
    folder: "maths",
    category: "Éducation",
    icon: "wheel",
    accent: "#ffbd73"
  },
  {
    id: "cercle-parfait",
    name: "Cercle parfait",
    description: "Trace un cercle au doigt ou à la souris autour du point central : l'outil calcule ta précision en pourcentage et garde ton meilleur score.",
    url: "https://cercleparfait.outilotheque.fr/",
    folder: "maths",
    category: "Éducation",
    icon: "circle",
    accent: "#ff9ad5"
  },
  {
    id: "course-sans-gagnant",
    name: "La course sans gagnant",
    description: "Fais arriver 3 voiturettes en même temps en réglant leurs délais ou leurs positions de départ : une animation pour travailler la vitesse et la proportionnalité.",
    url: "https://coursesansgagnant.outilotheque.fr/",
    folder: "maths",
    category: "Éducation",
    icon: "car",
    accent: "#8fd16a"
  },
  {
    id: "frise-chronologique",
    name: "Frise chronologique",
    description: "Crée des frises chronologiques personnalisées avec périodes colorées, événements illustrés et temps condensés, puis exporte-les en PNG ou SVG.",
    url: "https://frisechronologique.outilotheque.fr/",
    category: "Création",
    icon: "default",
    accent: "#e7a0a7"
  },
  {
    id: "crosscollege",
    name: "Cross du collège",
    description: "Prépare les listes d'élèves, organise les dossards et génère les documents PDF pour le cross.",
    url: "https://crosscollege.outilotheque.fr/",
    category: "Éducation",
    icon: "trophy",
    accent: "#f4b45f"
  },
  {
    id: "relatifs",
    name: "Relatifs pour tous",
    description: "Entraîne-toi en calcul avec des exercices d'addition, de soustraction, de multiplication et de division.",
    url: "https://relatifs.outilotheque.fr/",
    folder: "maths",
    category: "Éducation",
    icon: "calculator",
    accent: "#67d9c3"
  },
  {
    id: "qrcode",
    name: "Atelier QR",
    description: "Crée des QR codes personnalisés, ajoute un style ou un logo et prépare des planches à imprimer.",
    url: "https://qrcode.outilotheque.fr/",
    category: "Création",
    icon: "qr",
    accent: "#a89bff"
  },
  {
    id: "plan-de-classe",
    name: "Plan de classe",
    description: "Importe une liste Excel puis place les élèves dans la classe par glisser-déposer.",
    url: "https://plan-de-classe.outilotheque.fr/",
    category: "Productivité",
    icon: "seats",
    accent: "#78b7ff"
  },
  {
    id: "multiflip",
    name: "Multiflip",
    description: "Révise les tables de 3 à 9 avec des cartes interactives : multiplications, facteur manquant et décompositions.",
    url: "https://multiflip.outilotheque.fr/",
    folder: "maths",
    category: "Éducation",
    icon: "calculator",
    accent: "#a89bff"
  },
  {
    id: "enregistreur-ecran",
    name: "Enregistreur d’écran",
    description: "Enregistre ton écran et le son, recadre la vidéo puis télécharge le résultat en MP4 ou WebM selon le navigateur.",
    url: "https://enregistreurecran.outilotheque.fr/",
    category: "Productivité",
    icon: "record",
    accent: "#ff777f"
  },
  {
    id: "verbes-irreguliers-anglais",
    name: "Verbes irréguliers anglais",
    description: "Entraîne-toi à mémoriser les verbes irréguliers anglais avec ton application de révision interactive.",
    url: "https://verbes.outilotheque.fr/",
    category: "Éducation",
    icon: "book",
    accent: "#79c7ff"
  },
  {
    id: "compte-est-bon",
    name: "Le compte est bon",
    description: "Entraîne-toi au calcul mental en trouvant les opérations qui permettent d’atteindre le nombre cible.",
    url: "https://compteestbon.outilotheque.fr/",
    folder: "maths",
    category: "Éducation",
    icon: "calculator",
    accent: "#ffbd73"
  }
];

// Dossiers affichés sur la page d'accueil. Une application y est rangée avec `folder: "<id>"`.
window.PORTAL_FOLDERS = [
  {
    id: "maths",
    name: "Maths",
    description: "Calcul, géométrie, nombres relatifs, tables de multiplication, défis… tous les outils pour la classe de mathématiques.",
    icon: "folder",
    accent: "#7dcbdf"
  }
];

export const DRIVE_LINK = "https://drive.google.com/drive/folders/1Jf7ruuMJGlnWGHtXg_fJX1FdgD4pS4b9";

export const SKILLS = [
  {
    icon: "🤖",
    cat: "Intelligence Artificielle",
    tags: ["Python", "TensorFlow", "Scikit-learn", "CNN", "RandomForest", "NLP", "Streamlit"],
    color: "purple",
  },
  {
    icon: "🌐",
    cat: "Développement Web",
    tags: ["React", "Flask", "Symfony", "HTML/CSS", "JavaScript", "PHP"],
    color: "green",
  },
  {
    icon: "📡",
    cat: "IoT & Systèmes Embarqués",
    tags: ["ESP32", "ESP8266", "Arduino", "MQTT", "Blynk", "Ubidots", "Raspberry Pi"],
    color: "red",
  },
  {
    icon: "🖥️",
    cat: "Desktop & Base de Données",
    tags: ["C#", "JavaFX", "Java", ".NET", "SQL Server", "MySQL"],
    color: "yellow",
  },
  {
    icon: "🔌",
    cat: "Réseaux & Supervision",
    tags: ["TCP/IP", "Cisco", "Cacti", "DHCP/DNS", "VPN", "Active Directory"],
    color: "green",
  },
  {
    icon: "🛠️",
    cat: "Outils & DevOps",
    tags: ["Git", "GitHub", "Visual Studio", "Linux", "Windows"],
    color: "purple",
  },
];

export const PROJECTS = [
  {
    emoji: "🧠",
    title: "Prédiction du Diabète",
    cat: "ia",
    catLabel: "IA",
    desc: "Analyse automatique de bilans médicaux PDF et formulaire médical avec prédiction en temps réel via RandomForest.",
    fullDesc:
      "Application web complète permettant d'analyser des bilans médicaux PDF automatiquement et de prédire le risque diabétique en temps réel. Inclut un historique complet des prédictions et un formulaire médical interactif.",
    techs: ["Python", "Flask", "React", "RandomForest", "PDF Parsing"],
    skills: ["Machine Learning", "Développement web full-stack", "Traitement de documents PDF", "API REST"],
    github: "https://github.com/wiem503",
    drive: DRIVE_LINK,
  },
  {
    emoji: "🩻",
    title: "Brain Tumor Detection",
    cat: "ia",
    catLabel: "IA",
    desc: "Détection de tumeurs cérébrales à partir d'images IRM via un modèle CNN avec interface web.",
    fullDesc:
      "Système de détection automatique de tumeurs cérébrales utilisant un réseau de neurones convolutif (CNN) entraîné sur des IRM. L'interface web permet l'upload d'images et l'affichage du diagnostic en temps réel.",
    techs: ["Python", "TensorFlow", "CNN", "Flask", "HTML/CSS"],
    skills: ["Deep Learning", "Vision par ordinateur", "IA médicale", "Déploiement de modèles"],
    github: "https://github.com/wiem503",
    drive: DRIVE_LINK,
  },
  {
    emoji: "📄",
    title: "Smart Resume Analyzer",
    cat: "ia",
    catLabel: "IA",
    desc: "Analyse de CV avec score, recommandations personnalisées et ressources d'apprentissage.",
    fullDesc:
      "Outil NLP pour analyser des CVs et fournir un score de qualité, des recommandations d'amélioration et des ressources d'apprentissage adaptées au profil détecté.",
    techs: ["Python", "NLP", "Streamlit", "NLTK", "SpaCy"],
    skills: ["Traitement du langage naturel", "Analyse de texte", "Recommandation système"],
    github: "https://github.com/wiem503",
    drive: DRIVE_LINK,
  },
  {
    emoji: "🩸",
    title: "Détection Groupe Sanguin",
    cat: "ia",
    catLabel: "IA",
    desc: "Prédiction du groupe sanguin à partir d'empreintes digitales via CNN — alternative non invasive.",
    fullDesc:
      "Projet de Deep Learning médical utilisant un CNN pour prédire le groupe sanguin d'une personne à partir de ses empreintes digitales, offrant une alternative non invasive aux tests sanguins traditionnels.",
    techs: ["Python", "CNN", "Flask", "TensorFlow", "OpenCV"],
    skills: ["Deep Learning médical", "Traitement d'images", "Biométrie", "Déploiement Flask"],
    github: "https://github.com/wiem503",
    drive: DRIVE_LINK,
  },
  {
    emoji: "⌚",
    title: "Smart Watch COVID-19",
    cat: "iot",
    catLabel: "IoT",
    desc: "Montre intelligente mesurant SpO2, fréquence cardiaque et température avec alertes temps réel.",
    fullDesc:
      "Dispositif IoT de surveillance médicale pour patients COVID-19, mesurant en continu la saturation en oxygène (SpO2), la fréquence cardiaque et la température corporelle, avec des alertes automatiques via Blynk et Ubidots.",
    techs: ["ESP8266", "MAX30100", "DS18B20", "Blynk", "Ubidots", "C++"],
    skills: ["IoT médical", "Capteurs biomédicaux", "Alertes temps réel", "Protocoles IoT"],
    github: "https://github.com/wiem503",
    drive: DRIVE_LINK,
  },
  {
    emoji: "💉",
    title: "Syringe Infusion Pump",
    cat: "iot",
    catLabel: "IoT",
    desc: "Contrôle précis des fluides médicaux et surveillance à distance via IoT.",
    fullDesc:
      "Système IoT de contrôle d'une pompe à perfusion intraveineuse avec interface de surveillance à distance, permettant de contrôler précisément le débit des fluides médicaux administrés aux patients.",
    techs: ["IoT", "Microcontrôleur", "C++", "Surveillance distante"],
    skills: ["Contrôle de systèmes embarqués", "IoT médical", "Précision de débit", "Surveillance distante"],
    github: "https://github.com/wiem503",
    drive: DRIVE_LINK,
  },
  {
    emoji: "❤️",
    title: "Mesure Pression Artérielle",
    cat: "iot",
    catLabel: "IoT",
    desc: "Transmission des mesures de pression artérielle et alertes temps réel via ESP8266 + Line Notify.",
    fullDesc:
      "Système IoT de mesure de la pression artérielle avec transmission automatique des mesures et envoi d'alertes via Line Notify en cas de valeurs anormales.",
    techs: ["ESP8266", "Capteur PA", "Line Notify", "MQTT", "C++"],
    skills: ["Capteurs médicaux", "Notifications push IoT", "Protocoles de communication", "Alertes médicales"],
    github: "https://github.com/wiem503",
    drive: DRIVE_LINK,
  },
  {
    emoji: "👔",
    title: "Emploi du Temps Intelligent",
    cat: "web",
    catLabel: "Web",
    desc: "Application desktop (JavaFX+SQL) et version web (Symfony) pour gérer employés, projets et tâches.",
    fullDesc:
      "Solution complète de gestion d'emplois du temps en double version : une application desktop développée avec JavaFX et SQL, et une version web avec Symfony. Gestion des employés, projets, tâches et rapports d'activité.",
    techs: ["JavaFX", "Java", "Symfony", "PHP", "MySQL", "SQL"],
    skills: ["Architecture MVC", "Développement desktop & web", "Gestion de base de données", "Full-stack"],
    github: "https://github.com/wiem503",
    drive: DRIVE_LINK,
  },
  {
    emoji: "👥",
    title: "Employee Management System",
    cat: "web",
    catLabel: "Web",
    desc: "Application desktop CRUD complète en C# pour la gestion des employés, projets et tâches.",
    fullDesc:
      "Application desktop développée en C# avec .NET Framework proposant un système CRUD complet pour gérer les employés, leurs projets et tâches associées, avec des rapports et tableaux de bord.",
    techs: ["C#", ".NET", "SQL Server", "Windows Forms", "CRUD"],
    skills: ["Développement C#", "Conception BDD", "Interface Windows Forms", "Rapports et tableaux de bord"],
    github: "https://github.com/wiem503",
    drive: DRIVE_LINK,
  },
  {
    emoji: "🦷",
    title: "Dental Clinic Management",
    cat: "web",
    catLabel: "Web",
    desc: "Application C# Windows Forms avec connexion sécurisée (rôles Admin/User), gestion patients et rendez-vous.",
    fullDesc:
      "Application de gestion de clinique dentaire avec authentification sécurisée (rôles Admin et User). L'admin gère les comptes utilisateurs, tandis que les utilisateurs gèrent patients, rendez-vous, prescriptions et traitements.",
    techs: ["C#", "Windows Forms", "SQL Server", ".NET", "Authentification"],
    skills: ["Gestion des rôles", "Sécurisation d'accès", "CRUD complet", "Interface Windows Forms"],
    github: "https://github.com/wiem503",
    drive: DRIVE_LINK,
  },
  {
    emoji: "📊",
    title: "Supervision Réseau Cacti",
    cat: "network",
    catLabel: "Réseau",
    desc: "Supervision complète du réseau de la Compagnie Phosphate de Gafsa avec Cacti — Stage d'été.",
    fullDesc:
      "Stage d'été à la Compagnie Phosphate de Gafsa : supervision du réseau d'entreprise avec Cacti, installation de Linux, configuration des protocoles TCP/IP, ISO et STMP, gestion des routeurs et switches Cisco.",
    techs: ["Cacti", "Linux", "TCP/IP", "Cisco", "SNMP"],
    skills: ["Supervision réseau", "Administration Linux", "Configuration Cisco", "Monitoring d'infrastructure"],
    github: null,
    drive: DRIVE_LINK,
  },
  {
    emoji: "🏥",
    title: "Surveillance Salle IoT (PFE)",
    cat: "iot",
    catLabel: "IoT",
    desc: "Surveillance temps réel ESP32, capteurs DHT11/PIR, Firebase, ThingSpeak et contrôle d'accès RFID.",
    fullDesc:
      "Projet de fin d'études à l'Hôpital Régional de Metlaoui : système de surveillance en temps réel avec ESP32, capteurs DHT11 et PIR, affichage sur XAMPP/Firebase/ThingSpeak, alertes email et Telegram, contrôle d'accès RFID.",
    techs: ["ESP32", "DHT11", "PIR", "RFID", "Firebase", "ThingSpeak", "HTML/CSS/JS"],
    skills: ["IoT embarqué", "Cloud IoT", "Alertes automatiques", "Contrôle d'accès sécurisé", "Visualisation de données"],
    github: "https://github.com/wiem503",
    drive: DRIVE_LINK,
  },
];

export const EDUCATION = [
  {
    date: "Sept 2024 — Présent",
    title: "1ère Année Cycle Ingénieur — Informatique",
    sub: "École Supérieure Privée d'Ingénieurs de Monastir (ESPRIM) · Monastir, Tunisie",
  },
  {
    date: "Fév — Juin 2022",
    title: "Stage PFE — Technicienne IoT",
    sub: "Hôpital Régional de Metlaoui · Surveillance temps réel ESP32, Firebase, ThingSpeak, contrôle d'accès RFID",
  },
  {
    date: "Juil — Août 2021",
    title: "Stage — Technicienne Réseau",
    sub: "Compagnie Phosphate de Gafsa · Supervision réseau, TCP/IP, configuration routeurs & switches Cisco",
  },
  {
    date: "Sept 2019 — Juin 2022",
    title: "Licence TIC — Spécialité IoT et Réseau",
    sub: "Institut Supérieur d'Informatique et de Mathématique de Monastir",
  },
];

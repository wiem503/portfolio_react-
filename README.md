# 🚀 Portfolio — Wiem Chaabeni

Portfolio personnel développé avec **React + Vite**.

---

## 📁 Structure du projet

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── photo.jpg          ← Ta photo de profil
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   ├── Modal.jsx
│   │   ├── Tag.jsx
│   │   └── CatBadge.jsx
│   ├── data.js                ← Toutes les données (projets, compétences, formation)
│   ├── index.css              ← Styles globaux
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## ⚡ Lancer en local

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev

# 3. Ouvrir dans le navigateur
# http://localhost:5173
```

---

## 🌐 Déployer sur Vercel (gratuit)

1. Crée un compte sur [vercel.com](https://vercel.com)
2. Pousse ce projet sur GitHub
3. Dans Vercel → **Add New Project** → importe ton repo
4. Laisse les paramètres par défaut (Vite est détecté automatiquement)
5. Clique **Deploy** ✅

---

## ✏️ Personnaliser

- **Modifier les projets** → éditer `src/data.js`
- **Changer la photo** → remplacer `src/assets/photo.jpg`
- **Modifier les styles** → éditer `src/index.css`
- **Ajouter un lien GitHub de projet** → dans `src/data.js`, modifier le champ `github` du projet concerné

---

## 🛠️ Technologies

- React 18
- Vite 5
- CSS Variables (thème sombre)
- Google Fonts : Syne + DM Sans

# Trouve ton artisan

Application web permettant de trouver des artisans locaux par catégorie, consulter leur fiche détaillée et les contacter via un formulaire sécurisé.

Projet réalisé dans le cadre d’un développement fullstack (React / Node.js / MySQL) pour la Région Auvergne-Rhône-Alpes.

##  Fonctionnalités

-  Affichage des catégories
-  Liste des artisans
-  Filtrage par catégorie
-  Recherche par mot-clé
-  Fiche artisan détaillée
-  Formulaire de contact sécurisé
-  Responsive (Mobile First)
-  Respect des bonnes pratiques de sécurité

##  Stack technique

### Frontend
- React (Vite)
- React Router
- Axios
- CSS personnalisé (mobile first)

### Backend
- Node.js
- Express
- Sequelize (ORM)
- MySQL
- Helmet
- Express-rate-limit
- Express-validator
- CORS

##  Sécurité mise en place
- Helmet (headers sécurisés)
- Rate Limiting (protection brute force)
- Validation des données (express-validator)
- CORS restreint
- ORM Sequelize (protection injection SQL)

##  Accessibilité
Le site respecte les principes WCAG 2.1 :
- Contraste suffisant
- Navigation simple
- Structure HTML sémantique
- Labels associés aux formulaires
- Compatible clavier
- Responsive mobile first

## Installation

### Backend
cd backend
npm install
npm start

### Frontend
cd frontend
npm install
npm run dev

## Base de données

Importer db.sql
Importer seed.sql


##  Prérequis
- Node.js 
- MySQL
- Git

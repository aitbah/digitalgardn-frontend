# Digitalgardn Frontend

Interface utilisateur de l'application Digitalgardn, une plateforme de mise en relation entre des milliers de freelances et des clients du monde entier. Ce projet est initialisé avec Vite et utilisera un framework JavaScript moderne (React).

---

## Technologies et Librairies

| Catégorie                | Technologie / Librairie                     |
| ------------------------ | ------------------------------------------- |
| **Framework & Build**    | React 19, Vite                              |
| **Gestion d'état**       | Redux Toolkit, React-Redux                  |
| **Gestion des Données**  | TanStack Query (v5)                         |
| **Routage**              | React Router DOM                            |
| **Formulaires**          | React Hook Form                             |
| **Validation de Schéma** | Zod                                         |
| **Appels API**           | Axios (Intercepteurs & Gestion centralisée) |
| **UI & Style**           | Tailwind CSS, Shadcn/UI, Lucide React       |
| **Notifications**        | Sonner                                      |
| **Internationalisation** | i18next, react-i18next                      |
| **Temps Réel**           | Laravel Echo, Pusher-js                     |
| **Graphiques**           | Recharts                                    |
| **Export PDF**           | jsPDF                                       |
| **Carrousel**            | Embla Carousel                              |
| **Thème**                | next-themes                                 |
| **Environnement**        | Node.js v22.17.1, npm 10.9.2                |

---

## Fonctionnalités Implémentées

- ✅ **Architecture Robuste et Modulaire**
  - Organisation du code par fonctionnalités pour une maintenance simplifiée.
  - Utilisation de hooks et d'utilitaires pour un code propre et réutilisable.

- ✅ **Système d'Authentification Complet**
  - Inscription, connexion, déconnexion et récupération des informations de l'utilisateur.
  - Flux sécurisé de réinitialisation de mot de passe en plusieurs étapes.

- ✅ **Gestion d'État Centralisée**
  - État de l'application prévisible et maintenable.
  - Gestion complète du cycle de vie des appels API asynchrones.

- ✅ **Formulaires Intelligents et Expérience Utilisateur (UX)**
  - Validation des données en temps réel et gestion centralisée des erreurs.
  - Focus automatique sur les champs invalides et désactivation pendant le chargement.

- ✅ **Interface Utilisateur (UI) Moderne et Réactive**
  - Bibliothèque de composants d'interface cohérents et réutilisables.
  - Système de notifications global pour les retours utilisateur et indicateurs de chargement.

- ✅ **Internationalisation (i18n)**
  - Application entièrement traduisible avec gestion des textes de l'interface et des messages d'erreur.
  - Ajout des ressources de traduction anglaises pour les principaux modules de l'application.

- ✅ **Gestion des Données Asynchrones (TanStack Query)**
  - Utilisation de React Query pour la récupération et la mise en cache des données.
  - Optimisation des performances avec gestion automatique des états loading et error.
  - Invalidation plus complète des caches après mutations (commandes, avis, services, portefeuille et données admin).

- ✅ **Espace Profil & Paramètres Utilisateur**
  - Gestion de Profil : Mise à jour des informations et upload d'avatar.
  - Interface Contrôlée : Utilisation de Sheet (Shadcn) avec état contrôlé (activeSheet).
  - Zone de Danger : Actions sensibles avec dialogues de confirmation et gestion des erreurs.

- ✅ **Composants UI Avancés & UX**
  - WaitButton & useWait : Hook personnalisé pour gérer les délais sur les actions critiques.
  - CustomFormField : Standardisation des entrées avec validation Zod intégrée.

- ✅ **Nouveaux Composants UI**
  - SkillBadges : Composant réutilisable pour l'affichage des badges catégories et compétences avec lien.
  - AvatarIdentity : Composant unifié pour l'affichage des avatars et identités utilisateur.
  - Table : Composant table complet (TableHeader, TableBody, TableHead, TableRow, TableCell).
  - Select : Composant select accessible base sur Radix UI.
  - DataLoading / DataError / DataEmpty : États de données standardisés et réutilisables.
  - Skeletons métier pour listes, tables, graphiques, messages, services, taxonomies et détails.

- ✅ **Routage & Layout Restructurés**
  - SiteLayout : Layout global encapsulant les pages publiques.
  - AdminRoute : Guard de route protégeant l'espace administration par rôle.
  - SettingsLayout : Layout dédié aux paramètres utilisant useOutletContext pour partager les données.
  - Masquage des éléments de navigation pour les utilisateurs non authentifiés.

- ✅ **Portefeuille & Transactions**
  - Page Transactions avec historique des opérations du portefeuille.
  - Composants TRANSACTION_TYPE pour l'affichage typé des transactions.
  - Liens vers Portefeuille et Transactions dans le menu utilisateur et le header.
  - Routes dashboard dédiées pour le portefeuille et ses transactions.

- ✅ **Système de Commandes Complet**
  - Pages, routes et composants complets pour la gestion des commandes.
  - Flux d'achat avec ServicePurchaseDialog et ServiceInstructionsDialog.
  - Menu d'actions dynamique avec transitions de statuts selon le rôle (vendeur/acheteur).
  - Affichage du statut de commande dans ConversationItem et ChatWindow.

- ✅ **Messagerie Avancée**
  - Badge de messages non lus par conversation.
  - Liaison conversations-commandes avec affichage du statut dans l'en-tête.
  - Compteur de messages non lus initialisé en temps réel.
  - Envoi de fichiers dans les conversations.
  - Affichage des pièces jointes dans les bulles de messages.
  - Rafraîchissement des conversations et messages après envoi.

- ✅ **Notifications & Temps Réel**
  - Slice Redux pour les notifications globales avec badge dans le header.
  - Hook useRealtimeSubscriptions pour la gestion globale des canaux WebSocket.
  - Abonnements temps réel : commandes, messages, portefeuille.
  - Invalidation automatique du cache TanStack Query lors des événements broadcast.

- ✅ **Système d'Avis**
  - Composants et schémas pour la création d'avis après commande terminée.
  - Affichage de la liste des avis avec note sur la page de détail du service.
  - Saisie d'avis intégrée directement en fin de conversation.

- ✅ **Tableau de Bord Freelance**
  - Page et composants du tableau de bord avec statistiques.
  - Visualisations graphiques via Recharts.
  - Invalidation intelligente du cache lors des mutations.
  - Liste des avis récents et cartes de chargement dédiées aux widgets du dashboard.
  - Bouton de rafraîchissement global pour recharger les données principales du dashboard.

- ✅ **Espace Administration**
  - AdminLayout avec navigation latérale et protection par rôle.
  - Tableau de bord admin : statistiques globales (utilisateurs, services, commandes).
  - Gestion des utilisateurs : liste et modification du statut (actif/inactif/banni).
  - Gestion des services : liste, approbation et rejet.
  - Gestion des commandes : liste avec détails.
  - Gestion des catégories : CRUD complet avec CategoryFormDialog et sélection de parent.
  - Gestion des compétences : CRUD complet avec CompetenceFormDialog.
  - Pages admin pour avis, portefeuilles, transactions et langues.
  - Tableau de bord admin enrichi avec activité récente, tendances mensuelles, stats avis et finance plateforme.
  - Navigation admin enrichie avec sections catalogue, finance et toggles theme/langue.
  - Gestion du statut et affichage des badges dans les vues admin.
  - AdminPageHeader : En-tête partagé avec bouton refresh et indicateur isFetching.
  - Organisation des features admin par domaine (users/, services/, commandes/, stats/, categories/, competences/).
  - Affichage de la dernière activité et du nombre de jours d'inactivité des utilisateurs.
  - Skeletons dédiés aux tables et listes récentes de l'administration.

- ✅ **Navigation Contextuelle et Pages Partagées**
  - NavigationContext centralise les chemins publics, dashboard et admin.
  - Pages de détail réutilisées selon le contexte pour services, freelances, catégories et compétences.
  - Mini cartes réutilisables pour catégories, compétences et services.
  - Masquage des actions publiques d'achat et de contact pour les administrateurs.

- ✅ **Catalogue, Langues et Freelances**
  - Module langues complet avec pages publiques, composants, filtres, routes et traductions.
  - Gestion admin des langues avec API, hooks React Query, schéma Zod et formulaire dédié.
  - Affichage des langues sur le détail freelance et filtrage des services par langue.
  - Section des meilleurs freelances sur la page d'accueil.
  - Pages de détail catégorie et compétence basées sur les slugs.

- ✅ **Filtres, Pagination et Synchronisation URL**
  - FilterBar, PaginationBar et SearchBar réutilisables sur les listes.
  - Support généralisé des filtres et de la pagination dans les APIs frontend et les hooks React Query.
  - Hook useUrlFilters pour synchroniser les filtres avec l'URL.
  - Filtres admin pour utilisateurs, services, commandes, transactions, avis, portefeuilles, catégories, compétences et langues.
  - Bouton de rafraîchissement centralisé dans FilterBar via la prop onRefetch.

- ✅ **Gestion Avancée des Services**
  - ServiceForm multi-étapes pour création et édition des services.
  - Validation des fichiers existants et nouveaux.
  - Synchronisation des fichiers avec réordonnancement et suppression sélective.
  - ServicesTable et ServiceRowActions pour les listes dashboard et admin.
  - FilePickerButton générique pour les sélections de fichiers.

- ✅ **Export PDF des Commandes**
  - Génération de facture PDF avec jsPDF.
  - Bouton d'export intégré dans la liste des commandes.
  - Traductions dédiées pour le contenu de facture.

- ✅ **Thème, Langue et Ergonomie**
  - ThemeProvider avec support du mode sombre.
  - Toggles de thème et de langue dans le header et le layout admin.
  - Persistance de la langue sélectionnée dans localStorage.
  - ScrollToTop dans le site principal et l'administration.
  - Barre de navigation extraite dans Navbar avec bouton retour et recherche.
  - Logo, favicon et splash screen animé basés sur l'identité visuelle de l'application.

- ✅ **Profil et Onboarding Améliorés**
  - Gestion de l'avatar existant dans le formulaire profil.
  - Reset du formulaire utilisateur après modification.
  - Schéma avatar avec discriminated union pour différencier avatar existant et nouveau fichier.
  - Scroll ajouté dans la page de configuration freelancer.

---

## 📸 Captures d'écran
 
### Authentification & Onboarding
| Interface de connexion | Interface d'inscription | Interface d'onboarding |
|---|---|---|
| ![Interface de connexion](screenshots/interface-de-connexion.jpg) | ![Interface d'inscription](screenshots/interface-dinscription.jpg) | ![Interface d'onboarding](screenshots/interface-donboarding.jpg) |
 
### Services
| Liste des services | Création de service |
|---|---|
| ![Liste des services](screenshots/liste-des-services.jpg) | ![Création de service](screenshots/creation-de-service.jpg) |
 
| Création de service (images) | Création de service (catégories, compétences) |
|---|---|
| ![Création de service - images](screenshots/creation-de-service-images.jpg) | ![Création de service - catégories/compétences](screenshots/creation-de-service-categories-competences.jpg) |
 
### Commandes & Portefeuille
| Espace commandes client | Consultation du portefeuille virtuel | Historique des transactions |
|---|---|---|
| ![Espace commandes client](screenshots/espace-commandes-client.jpg) | ![Portefeuille virtuel](screenshots/consultation-du-portefeuille-virtuel.jpg) | ![Historique des transactions](screenshots/historique-des-transactions-du-portefeuille.jpg) |
 
### Messagerie
| Liste des conversations | Messagerie instantanée |
|---|---|
| ![Liste des conversations](screenshots/liste-des-conversations-utilisateur.jpg) | ![Messagerie instantanée](screenshots/interface-de-messagerie-instantanee.jpg) |
 
### Espace Freelance
| Tableau de bord freelance | Gestion des avis |
|---|---|
| ![Tableau de bord freelance](screenshots/vue-generale-du-tableau-de-bord-freelance.jpg) | ![Gestion des avis](screenshots/gestion-des-avis-du-freelance.jpg) |
 
### Administration
| Tableau de bord administrateur | Gestion des utilisateurs |
|---|---|
| ![Tableau de bord administrateur](screenshots/tableau-de-bord-administrateur.jpg) | ![Gestion des utilisateurs](screenshots/gestion-des-utilisateurs.jpg) |
 
---

## Installation et Lancement

Suivez ces étapes pour configurer et lancer le projet sur votre machine locale.

**1. Cloner le projet**

```bash
git clone https://github.com/yi3za/digitalgardn-frontend.git
cd digitalgardn-frontend
copy .env.example .env
npm install
npm run dev
```

**Configuration environnement**

- `VITE_API_BASE_URL` permet de configurer l'URL du backend sans modifier le code source.

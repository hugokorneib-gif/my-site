# Thème Shopify WattUrban

Thème Shopify natif en Liquid, conçu dans la continuité graphique de la landing WattUrban/JFD Promo : fond crème, accents vert profond et citron, typographie éditoriale, visuels urbains et mise en page responsive.

## Pages et fonctions

Le thème comprend l’accueil configurable, les collections et leurs tris, les fiches produit avec variantes et disponibilité, le panier natif Shopify, la recherche, les pages de contenu et de contact, le blog, les articles, la page 404 et un parcours client cohérent (connexion, création de compte, récupération/réinitialisation du mot de passe, activation et espace compte). Les références produits, prix, variantes et stocks viennent du catalogue Shopify. Si le catalogue est vide, les zones de produits affichent un état vide explicite plutôt que des articles inventés.

Les modèles `templates/customers/*` sont les modèles de comptes client **classiques**. Si la boutique utilise les nouveaux comptes client Shopify, les pages de connexion et d’espace client sont hébergées par Shopify et se personnalisent dans **Paramètres → Paiement → Comptes client → Modifier** (éditeur de paiement et comptes), pas avec les templates Liquid du thème. Le correctif de couleur du footer, lui, s’applique à la newsletter du thème.

Le code WATTNOEL5 est affiché comme une offre de bienvenue de 5 % pour les nouveaux clients sans commande antérieure, à usage unique par client, non cumulable et valable jusqu’au 25 décembre 2026 à 23 h 59 (heure de Paris). Les conditions et la date sont également configurées dans les paramètres du thème. L’inscription newsletter du panier et du footer demande une action positive avec une case de consentement initialement décochée. Dans le footer clair, le placeholder e-mail et la phrase de consentement sont désormais en gris foncé pour rester lisibles.

## Installation Shopify

1. Publier et organiser les produits et collections dans l’Admin Shopify; créer ou vérifier les menus et les pages légales/contact.
2. Vérifier que la réduction WATTNOEL5 de l’Admin correspond aux conditions affichées dans le thème.
3. Depuis un environnement disposant de Shopify CLI et des permissions `read_themes`/`write_themes`, valider le thème : `shopify theme check --path . --no-input`.
4. Téléverser comme thème non publié : `shopify theme push --unpublished --path .` puis prévisualiser le thème dans Shopify.
5. Après vérification du rendu, de la configuration des comptes et du catalogue, publier depuis Shopify Admin ou avec `shopify theme publish`.

L’import dans Shopify et la publication ne sont pas effectués par ce dépôt. Aucun identifiant ou jeton d’accès Shopify n’est stocké ici. Un téléversement via `theme push` requiert une autorisation de thème Shopify et le thème publié change uniquement lors de l’étape distincte de publication.

## Organisation

- `layout/` : layout commun, métadonnées et groupes d’en-tête/pied de page.
- `sections/`, `snippets/` : sections Liquid et composants réutilisables.
- `templates/` : modèles JSON des pages Shopify, y compris les comptes classiques.
- `assets/` : styles, scripts et visuels WattUrban.
- `config/`, `locales/` : réglages éditoriaux, palette, promotion et libellés français.

## Catalogue et réglages

Dans l’éditeur de thème, choisir les collections de la page d’accueil, régler le menu et téléverser le logo. La sélection produit principale et les cartes de catégories restent branchées sur Shopify. Les prix, les variantes et la disponibilité sont rendus à partir des données du produit. Vérifier aussi les adresses de contact et les pages de politiques dans l’Admin avant d’ouvrir la boutique.

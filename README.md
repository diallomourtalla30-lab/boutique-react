# boutique-react

La mini-boutique de l'atelier 1 (catalogue, recherche, filtre par catégorie, panier), refaite avec React et TypeScript.

## Lancer le projet
npm install
npm run dev

## Comparaison avec l'atelier 1

### 1. Combien de fois écriviez-vous afficherPanier() ou afficherCatalogue() ?
Dans l'atelier 1, j'appelais la fonction d'affichage à chaque changement : XX fois. Dans l'atelier 2, jamais : React réaffiche tout seul les composants quand l'état change.

### 2. Quels fichiers sont identiques dans les deux ateliers ?
types.ts, catalogue.ts, outils.ts et panier.ts. Ils contiennent seulement des données et des calculs en TypeScript, sans document ni createElement, donc ils marchent avec React sans aucune modification.

### 3. Un avantage de React et une difficulté
Avantage : l'écran suit automatiquement l'état. Je décris à quoi la page doit ressembler selon les données, et je n'ai plus à mettre à jour chaque morceau à la main. Le code est aussi plus lisible, découpé en petits composants (Entete, CarteProduit, Catalogue, Panier, BarreFiltres).
Difficulté : faire passer les fonctions de App jusqu'au bouton, à travers les composants intermédiaires (App, Catalogue, CarteProduit), avec les types des props à écrire à chaque niveau.
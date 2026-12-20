# nrastyle — Boutique streetwear

Une boutique frontend pour une marque de streetwear minimaliste, construite avec Next.js 16 et Tailwind CSS. Mise en page épurée avec des textures grunge urbaines subtiles, des visuels produits en CSS/SVG et un panier local interactif.

## Lancer le projet

```bash
npm install
npm run dev
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000).

## Ce qui est inclus

- **Accueil** — héro nrastyle en police gothique, produits regroupés par catégorie (autant de pièces affichées dans chaque catégorie), catégories, présentation de la marque, newsletter
- **Boutique** — filtres par catégorie et tri, pour 50 produits
- **Fiche produit** — choix de taille, couleur et quantité, ajout au panier, détails dépliables, produits associés
- **Panier latéral** — ajout, retrait, quantités, sous-total, enregistré dans `localStorage`
- **Visuels produits** — silhouettes de vêtements en SVG avec dégradés, bruit et trame ; aucun fichier image requis

## Structure

```
app/
  layout.tsx              coque commune, providers, navigation, pied de page, panier
  page.tsx                accueil
  shop/page.tsx           collection
  product/[slug]/page.tsx fiche produit
  globals.css             Tailwind + utilitaires de texture
components/               composants d’interface
lib/products.ts           catalogue (modifiez ici les produits)
lib/types.ts              types partagés
```

## Notes

- Le paiement est volontairement désactivé : cette version ne comporte que le frontend.
- Les « images » produits sont des placeholders CSS/SVG. Remplacez `ProductVisual` par de vraies balises `<img>` dès que vous avez des photos.
- Les couleurs et polices se configurent dans `tailwind.config.ts` et `app/globals.css`.
- Les prix sont affichés en dollars. Modifiez `formatPrice` dans `lib/products.ts` pour passer à une autre devise.

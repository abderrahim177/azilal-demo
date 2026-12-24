# Azilal — site bilingue (FR / AR)

Site de démonstration pour la ville d’Azilal (province d’Azilal, Béni Mellal-Khénifra) :
sites touristiques, guides locaux avec tarifs, hébergements, infos pratiques.

- React / Vite / Tailwind CSS v4
- Héros photo : les sommets enneigés du Haut Atlas au-dessus d’Aït Bouguemez (photo libre, créditée), avec dérive de caméra et parallaxe au défilement
- Bilingue français / arabe avec bascule, RTL complet, choix mémorisé (localStorage `azilal.langue`)
- Build statique dans `docs/`, publié par GitHub Pages

## Développement

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # génère docs/
```

## Crédits

Photos : Wikimedia Commons, licences libres (voir le pied de page du site).
Contenu : sources publiques (UNESCO Géoparc du M’Goun, offices de tourisme, sites des établissements).

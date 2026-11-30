# Portfolio — Sofien Smaoui

Portfolio personnel en HTML, CSS et JavaScript vanilla (aucune dépendance, aucun build).

## Contenu

| Fichier | Rôle |
| --- | --- |
| `index.html` | Structure du site (présentation, parcours, compétences, projet, contact) |
| `style.css` | Mise en forme, thème clair/sombre, responsive |
| `script.js` | Animations : nom lettre par lettre, texte qui se tape, compteurs, carte 3D, filtre de compétences, copie de l'email, bascule de thème |
| `photo.jpg` | Portrait affiché dans la section d'accueil |

## Fonctionnalités

- Design responsive (mobile, tablette, desktop)
- Thème clair / sombre automatique + bascule manuelle
- Respect de `prefers-reduced-motion`
- Accessibilité : navigation au clavier, `aria-label`, `aria-expanded`, `aria-pressed`
- 100 % statique : aucun serveur ni installation nécessaire

## Lancer le site en local

Ouvrir simplement `index.html` dans un navigateur, ou servir le dossier :

```bash
python -m http.server 8000
```

Puis ouvrir <http://localhost:8000>.

## Déploiement

Le site étant entièrement statique, il peut être publié tel quel sur GitHub Pages
(Settings → Pages → Source : branche `main`, dossier `/ (root)`).

## Auteur

**Sofien Smaoui** — Étudiant en 3ème année de Licence en Technologies de l'Informatique, ISET Sidi Bouzid.

# Claude Code — IDE

Un éditeur de code web (Monaco / VS Code) qui charge le contenu du repo
[`yasasbanukaofficial/claude-code`](https://github.com/yasasbanukaofficial/claude-code).
Tu peux naviguer dans l'arborescence, ouvrir plusieurs fichiers en onglets, les
éditer avec coloration syntaxique, et exporter tes modifications.

## Fonctionnalités

- Arborescence complète du repo (1906 fichiers, ~35 MB)
- Recherche par nom de fichier dans la sidebar
- Onglets multiples avec indicateur de modification
- Éditeur Monaco (le moteur de VS Code) avec :
  - coloration TypeScript/TSX/JS/JSON/Markdown/CSS/HTML/YAML/Python/Go/Rust…
  - minimap, repli de blocs, multi-curseur, recherche/remplace (`Ctrl+F`)
- Aperçu d'images natif (PNG, JPG, SVG, WebP…)
- Sauvegarde locale automatique dans `localStorage` (aucun serveur)
- Export d'un fichier individuel ou bundle de toutes les modifs
- Bouton « Réinitialiser » pour repartir du contenu original
- Restauration automatique des onglets ouverts entre sessions

## Démarrer en local

```bash
npm install
npm run dev
```

Ouvre <http://localhost:5173>.

## Builder pour la production

```bash
npm run build
npm run preview     # vérification rapide
```

Le build est généré dans `dist/`.

## Déploiement

Le projet est prêt à déployer sur **n'importe quel hébergeur statique** :

### Vercel

```bash
npx vercel
```

Aucune config nécessaire — Vercel détecte Vite automatiquement.

### Netlify

- Build command : `npm run build`
- Publish directory : `dist`

### GitHub Pages

```bash
npm run build
# Sert le contenu de dist/ avec le base path adéquat
```

`vite.config.ts` utilise `base: "./"` donc tous les chemins sont relatifs et
fonctionnent sous n'importe quel sous-chemin.

## Structure

```
claude-code-ide/
├── public/
│   ├── manifest.json     # liste de tous les fichiers du repo
│   └── repo/             # contenu complet du repo (servi en statique)
├── src/
│   ├── main.tsx          # entrée React
│   ├── App.tsx           # layout + état global
│   ├── styles.css        # thème dark VS Code-like
│   ├── fileUtils.ts      # arborescence, détection de langage
│   ├── storage.ts        # persistance localStorage
│   └── components/
│       ├── FileTree.tsx
│       ├── Tabs.tsx
│       └── EditorPane.tsx
├── index.html
├── vite.config.ts
└── package.json
```

## Limitations

- **Lecture seule côté serveur.** Les modifs sont stockées dans `localStorage`
  du navigateur. Pour les récupérer, utilise « Exporter modifs » qui télécharge
  un bundle texte.
- Pas d'exécution de code dans l'éditeur — c'est un viewer/éditeur, pas un
  runtime Node.

## Mettre à jour le contenu du repo

Pour rafraîchir avec la dernière version du repo source :

```bash
rm -rf public/repo
git clone --depth 1 https://github.com/yasasbanukaofficial/claude-code.git tmp-repo
rm -rf tmp-repo/.git
mv tmp-repo public/repo

# Régénère le manifest
node -e "
const fs=require('fs'),p=require('path');
const root='public/repo';const out=[];
(function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){
  const f=p.join(d,e.name);
  if(e.isDirectory())walk(f);
  else out.push({path:p.relative(root,f).replaceAll('\\\\','/'),size:fs.statSync(f).size});
}})(root);
fs.writeFileSync('public/manifest.json',JSON.stringify({files:out},null,0));
console.log('Manifest:',out.length,'files');
"
```

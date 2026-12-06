<!-- prettier-ignore -->
@~/Desktop/Code/memory/stack/angular.md
@~/Desktop/Code/memory/stack/design.md

<!-- Ne retire pas le `prettier-ignore` ci-dessus : en Markdown GFM un `~` isolé ouvre un barré,
     donc Prettier réécrirait `@~/…` en `@~~/…` et casserait les imports. -->

Les conventions que ce package **impose** sont décrites dans les fichiers importés ci-dessus —
source de vérité : `~/Desktop/Code/memory`. Une règle d'ici doit servir une convention de là-bas ;
si les deux divergent, c'est la mémoire qui tranche.

# @valentindft/ng-base-config

Config ESLint, Prettier, Stylelint, TypeScript et lint-staged mutualisée entre tous mes projets
Angular. Publiée publiquement sur npmjs. Repo : `github.com/ValentinDft/ng-base-config`.

Vue d'ensemble du toolkit et de son deuxième package : la mémoire,
`projets/angular-base-toolkit.md`.

## Ce que contient le package

| Export | Fichier | Rôle |
|---|---|---|
| `/eslint` | `eslint/index.js` | Factory flat config. Prend `{ prefix }` (défaut `app`) et `{ tsconfigRootDir }`. Étend `@eslint/js` + `typescript-eslint` (recommended + stylistic) + `angular-eslint`. |
| `/prettier` | `prettier/index.js` | singleQuote, trailingComma `all`, printWidth 100, parser `angular` sur les `.html`. |
| `/stylelint` | `stylelint/index.js` | Étend `stylelint-config-standard-scss`. C'est **lui** qui impose BEM, via `selector-class-pattern`. |
| `/tsconfig/base.json` | — | TypeScript strict au-delà des défauts Angular, dont `exactOptionalPropertyTypes` et `strictTemplates`. |
| `/lint-staged` | `lint-staged/index.js` | Règles du hook pre-commit. |

## Contraintes à connaître

- **Une modification ici se propage à tous les projets.** Avant de durcir une règle, vérifier
  qu'elle ne casse pas le code existant de MonGarage et Pixel War.
- Les règles **type-aware** (`no-floating-promises`, `await-thenable`) exigent
  `parserOptions.projectService: true` : le projet consommateur doit avoir un `tsconfig.json`
  valide, sinon ESLint échoue au lieu de prévenir.
- **Pas de règle sur `OnPush`.** `OnPush` est le défaut depuis Angular v22 et la convention est de
  ne pas l'écrire. Une règle `prefer-on-push-*` a existé ici : ne pas la réintroduire.
- `prefix` vaut `app` sur tous les projets. Le paramètre reste pour un cas particulier, ce n'est pas
  une invitation à varier.
- Le pattern BEM n'autorise **qu'un** niveau d'élément et **un** de modificateur :
  `block__element--modifier`. Un `&__a__b` imbriqué est rejeté, et c'est voulu.
- `no-descending-specificity` est désactivé : trop bruyant dans des styles de composants Angular
  encapsulés.

## Faire évoluer une règle

1. Modifier le fichier concerné.
2. Bumper `version` dans `package.json`, en semver.
3. Commiter, puis `git tag vX.Y.Z && git push --tags`.
4. Dans chaque projet : `npm update @valentindft/ng-base-config`.

La publication part de GitHub Actions sur le tag, via le **trusted publishing (OIDC)** : aucun
`NPM_TOKEN` n'est stocké. Le workflow échoue volontairement si le tag ne correspond pas à la
`version` du `package.json` — donc l'étape 2 n'est pas optionnelle.

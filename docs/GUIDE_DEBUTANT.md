# Guide pour débutant : modifier, envoyer sur GitHub, héberger

## 1. Où est quoi ?
```
chermiti-github/
├─ client/        → le SITE que l'on voit (React) : pages, couleurs, textes
│   └─ src/       pages.jsx (pages), styles.css (couleurs/design), i18n/ (traductions fr-ar-en)
├─ server/        → le CERVEAU (Node.js) : comptes, bases de données, calculs
│   ├─ src/       app.js (routes), bi.js (tableaux de bord), plateforme/ (écoles, abonnements)
│   └─ tests/     les tests automatiques
├─ docs/          → toute la documentation
├─ render.yaml    → réglages de l'hébergement GRATUIT (démonstration)
└─ .env           → vos secrets (JAMAIS envoyé sur GitHub)
```

## 2. Lancer le site sur votre PC
```
cd C:\Users\kaisc\chermiti-github
npm run install:all      (une seule fois)
npm run dev              (laisser la fenêtre ouverte)
```
Ouvrez http://localhost:5173. Pour arrêter : **Ctrl+C**, puis `O`. Repartir de zéro : `npm run reset:demo`.

## 3. Modifier un fichier
1. Ouvrez le dossier dans **VS Code** (clic droit › « Ouvrir avec Code »).
2. Modifiez, par exemple, un texte dans `client/src/pages.jsx` : le navigateur se met à jour tout seul.
3. Pour un texte visible, écrivez toujours `tt('Mon texte')` (pas de texte brut) et ajoutez sa traduction dans `client/src/i18n/ar.json` et `en.json`. Vérification : `npm run i18n:verifier --prefix client`.
4. Avant d'envoyer : `npm test` (doit afficher `# fail 0`).

## 4. Envoyer sur GitHub (à chaque fois)
```
cd C:\Users\kaisc\chermiti-github
git status                      ← liste ce qui a changé
git add -A                      ← prépare tous les changements
git commit -m "Ce que j'ai changé"
git push origin main            ← envoie sur GitHub
```
* **Première fois sur un PC** : `git config --global user.name "Votre nom"` et `git config --global user.email "vous@exemple.com"`.
* **« rejected / non-fast-forward »** : `git pull --rebase` puis `git push origin main`.
* **`.env` ne doit jamais apparaître** dans `git status`.
* **Installer une nouvelle version reçue en zip** : dézippez dans un dossier, puis
  `robocopy C:\chemin\du\zip-dezippe . /MIR /XD .git node_modules /XF .env package-lock.json` (attention : `/MIR` supprime ce qui n'existe pas dans la source), puis les 4 commandes ci-dessus.

## 5. Héberger gratuitement sur Render (démonstration pour le professeur)
1. Créez un compte sur render.com (gratuit) avec votre compte GitHub.
2. **New + › Blueprint** › choisissez le dépôt `Kais67/Chermiti` › **Apply**. Render lit `render.yaml` et crée le service.
3. Attendez la fin du déploiement (5 à 10 min) : l'état passe à **Live**. Votre adresse : `https://….onrender.com`.
4. Vérifiez : `…/api/sante` doit répondre `{"ok":true…}`. Ouvrez l'adresse : vous voyez les deux écoles de démonstration. Console propriétaire : `…/plateforme` (`superadmin@demo.tn` / `SuperDemo#2026`).
5. Écrivez cette adresse dans `Identifiants_comptes_demo.docx` (zone jaune) et remettez-le au professeur.
* L'hébergement gratuit **s'endort** après 15 minutes sans visite (premier chargement : 30 à 60 s) et **recrée les données de démonstration à chaque redémarrage**.
* Après chaque `git push origin main`, Render se met à jour tout seul.
* Dans Render › Environment, si vous ne passez pas par le Blueprint : `DEMO_ECOLES=true`, `ALLOW_DEMO_SEED=true`, `SUPER_ADMIN_EMAIL`, `SUPER_ADMIN_PASSWORD`, `JWT_SECRET`, et *Health Check Path* = `/api/sante`.

## 6. Le super-administrateur (vous, propriétaire)
* **Accès** : `adresse-du-site/plateforme` (ou le bouton « 🔐 Espace plateforme » en bas à gauche de la page de connexion).
* **Créer une école** : formulaire « Créer une école » (code, nom, plan, couleur, administrateur). Donnez à l'école son **code** : ses utilisateurs le saisissent (ou la choisissent) à l'ouverture.
* **Gérer** : Modifier (plan, fin d'abonnement, couleur), Suspendre/Réactiver, Statistiques, Mot de passe de l'administrateur oublié, Entrer comme administrateur (assistance).
* **Changer votre mot de passe** : « Changer mon mot de passe ». **Oublié** : voir `docs/architecture_multi_ecoles.md` (variable `SUPER_ADMIN_FORCE_RESET`).
* Plans et limites : `docs/plans_et_abonnements.md`.

## 7. Hébergement professionnel et boutiques
Google Cloud : `docs/hebergement_google_cloud.md` · Play Store / App Store : `docs/publication_stores.md`. Ces étapes sont payantes ou demandent un compte : faites-les **après** la remise au professeur.

## 8. Problèmes fréquents (Windows)
| Message | Solution |
|---|---|
| `ECONNREFUSED` dans la fenêtre `[WEB]` | Le serveur `[API]` s'est arrêté : lisez les lignes `[API]` plus haut ; vérifiez `JWT_SECRET` dans `.env`. |
| `JWT_SECRET manquant` | Créez `.env` : `copy .env.example .env`, puis mettez une longue valeur à `JWT_SECRET`. |
| `EADDRINUSE` (port occupé) | Une ancienne fenêtre tourne encore : fermez-la, ou redémarrez le PC. |
| `Identifiants incorrects` | Mauvais compte : voir `docs/demo_comptes.md` (e-mail de l'école choisie). |
| Erreur de compilation `node-gyp` | Normal sans impact : le projet utilise le SQLite intégré à Node. |

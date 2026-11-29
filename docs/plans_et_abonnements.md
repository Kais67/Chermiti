# Plans et abonnements (modèle SaaS)

Vous (propriétaire de la plateforme = **super-administrateur**) créez chaque école dans `/plateforme`. L'**administrateur de l'école** gère ensuite ses propres utilisateurs (enseignants, parents, élèves, comptable, directeur). Vous ne voyez les données d'une école que si vous « entrez comme administrateur » pour une assistance (action enregistrée).

| | Essai | Standard | Premium |
|---|---|---|---|
| Élèves maximum | **60** | **500** | illimité |
| Tableaux de bord BI | 2 (vue générale, finances) | 7 (tous sauf alertes précoces et stratégie) | **9** |
| Pour qui ? | Test gratuit d'une école | École normale | Grande école / direction exigeante |

* **Date de fin d'abonnement** : facultative. Quand elle est dépassée, les utilisateurs de l'école voient « L'abonnement de cet établissement a expiré » ; prolongez la date dans *Modifier* et l'accès revient aussitôt (aucune donnée n'est perdue).
* **Alertes** : l'administrateur de l'école voit un bandeau 30 jours avant la fin (rouge à 7 jours). Votre tableau de bord liste les écoles qui expirent bientôt ou ont expiré, avec leur contact.
* **Limite d'élèves** : à la limite, l'ajout d'un élève (formulaire, import CSV, validation d'une pré-inscription) est refusé avec un message clair.
* **Modifier les limites** : fichier `server/src/lib/plans.js`.
* **Couleur d'école** : 6 thèmes (corail, bleu, vert, violet, orange, turquoise) choisis à la création ou dans *Modifier*.
* **Non automatisé** : la facturation (factures, paiement de l'abonnement en ligne) n'est pas branchée ; vous gérez les dates à la main dans la console. Possible évolution.

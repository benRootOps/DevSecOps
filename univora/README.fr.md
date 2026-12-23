# Univora

Prototype d'application de gestion universitaire générée par IA, puis auditée, sécurisée et déployée sur **k3s**.

Chaque université peut créer un compte et dispose de son propre espace pour gérer son établissement. Le projet n'est pas un SaaS complet : c'est une preuve de concept.

## Le but du projet

Prouver qu'une IA peut générer une application belle et fonctionnelle, mais qu'elle n'est pas prête pour la production sans un audit humain.

L'IA écrit. L'humain sécurise.

## Stack

- **Frontend :** React
- **Backend :** Laravel (PHP)
- **Déploiement :** Docker + k3s (Kubernetes léger)

## Audit de sécurité

Voici les principales failles trouvées dans le code généré par l'IA, et les corrections apportées :

| Faille trouvée | Risque | Correction |
| :--- | :--- | :--- |
| Token d'authentification stocké dans le `localStorage` | Récupérable par JavaScript en cas de XSS | Passage en cookie `HttpOnly`, `Secure` et `SameSite` |
| Taille des fichiers uploadés non limitée | Saturation du disque / DoS | Limite de taille + validation du type MIME côté serveur |
| Pas de validation stricte des entrées | Injection, données corrompues | Form Requests Laravel + règles de validation |
| Pas de rate limiting sur le login | Brute force | Limitation des tentatives de connexion |
| CORS trop permissif (`*`) | Accès API depuis n'importe quel site | CORS restreint au domaine du frontend |
| Mass Assignment non protégé | Modification de champs sensibles | `$fillable` défini sur les modèles |
| Messages d'erreur trop verbeux | Fuite d'informations techniques | Erreurs génériques en production |

## Déploiement

L'application est conteneurisée et déployée sur un cluster **k3s**, avec des manifests Kubernetes pour le frontend, le backend et la base de données.

## Conclusion

Une IA peut générer 80% d'une application. Les 20% restants — sécurité, configuration, déploiement — font la différence entre une démo et un produit prêt pour la production.

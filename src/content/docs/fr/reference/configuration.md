---
title: Configuration du serveur
description: Tous les réglages de config/fidorial.yaml et des fichiers propres à chaque monde.
---

Le serveur lit ses réglages dans des fichiers YAML du dossier `config/`, écrits avec leurs valeurs par
défaut et un commentaire sur chaque clé au premier démarrage. Redémarre le serveur après les avoir
modifiés.

| Fichier                                                                 | Contenu                                                                                                           |
|-------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------|
| `config/fidorial.yaml`                                                  | Réglages de tout le serveur.                                                                                      |
| `config/fidorial-world-default.yaml`                                    | Réglages par défaut de chaque monde.                                                                              |
| `world/dimensions/<namespace>/<name>/data/fidorial/fidorial-world.yaml` | Surcharges pour un seul monde (par exemple `…/minecraft/overworld/…`). N'y mets que les clés que tu veux changer. |

Chaque fichier commence par une clé `config-version`, qui sert à mettre le fichier à jour d'une version
de Fidorial à l'autre : n'y touche pas. Un fichier sans cette clé, ou écrit par un Fidorial plus récent,
est refusé au démarrage avec un message qui dit quoi faire (en général : supprimer le fichier pour
retrouver les valeurs par défaut). Une valeur invalide arrête aussi le serveur, avec le nom de la clé
en cause.

:::tip
Les anciens builds utilisaient un fichier `fidorial.properties`. Si tu en as encore un, reporte ses
valeurs à la main dans les fichiers YAML : les noms des clés sont presque les mêmes, mais regroupés
en sections.
:::

## `fidorial.yaml`

### `network`

| Clé                                | Défaut  | Rôle                                                                                                                                                                       |
|------------------------------------|---------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `port`                             | `25565` | Port d'écoute du serveur (1–65535).                                                                                                                                        |
| `online-mode`                      | `true`  | Authentifier les joueurs auprès de Mojang. `false` accepte n'importe quel pseudo : pour les tests en local. Ignoré derrière Velocity, où le proxy authentifie les joueurs. |
| `encrypt-offline-mode-connections` | `false` | Chiffrer les connexions même en mode hors ligne.                                                                                                                           |
| `key-rotation-period-seconds`      | `60`    | Temps minimum, en secondes, avant que la clé qui chiffre les nouvelles connexions soit renouvelée. `0` utilise une nouvelle clé pour chaque connexion.                     |
| `compression-threshold`            | `256`   | Les paquets d'au moins cette taille (en octets) sont compressés. `-1` désactive la compression.                                                                            |
| `compression-level`                | `-1`    | Force de la compression des paquets, de `1` (le plus rapide) à `9` (le plus petit). `-1` prend le niveau par défaut, 6, comme zlib. `0` les stocke sans les compresser : pour couper la compression, mets `compression-threshold` à `-1`. |
| `use-io-uring`                     | `false` | Utiliser le transport réseau io_uring quand le système le permet (Linux). Quand io_uring est inutilisable, ou que ses boucles d'événements ne démarrent pas, le serveur en donne la raison dans la console et se rabat sur epoll. |
| `use-native-codecs`                | `true`  | Compresser et chiffrer les paquets avec des bibliothèques natives (libdeflate, et OpenSSL ou CommonCrypto sur macOS) là où [crumple](https://github.com/PaperMC/crumple) les fournit : Linux x86_64 et aarch64, macOS sur Apple Silicon. Ailleurs, ou avec `false`, ce sont les implémentations du JDK qui servent. |
| `enforce-secure-chat`              | `true`  | Exiger des messages de chat signés.                                                                                                                                        |
| `accepts-transfers`                | `false` | Laisser entrer les joueurs envoyés par un autre serveur avec `/transfer` (ou un paquet de transfert). Avec `false`, ils sont déconnectés.                                  |
| `proxy.mode`                       | `none`  | `none` pour les connexions directes, `velocity` derrière un proxy Velocity (forwarding moderne).                                                                           |
| `proxy.secret`                     | vide    | Le `forwarding.secret` de Velocity. Obligatoire quand `mode` vaut `velocity`.                                                                                              |
| `proxy-protocol.enabled`           | `false` | Chaque connexion commence par un en-tête du protocole PROXY, v1 ou v2, envoyé par HAProxy ou un répartiteur de charge, dont l'adresse devient celle du joueur. Les clients ne peuvent alors se connecter qu'à travers lui ([guide](/fr/getting-started/server/#haproxy-et-répartiteurs-de-charge)). |
| `proxy-protocol.trusted-proxies`   | vide    | Adresses IP ou blocs CIDR depuis lesquels se connectent les proxys, comme `[10.0.0.0/8, 2001:db8::/32]`. Les connexions venues d'ailleurs sont fermées. Vide, l'en-tête est accepté depuis n'importe quelle adresse. |

### `status`

L'apparence du serveur dans la liste multijoueur.

| Clé           | Défaut                                                       | Rôle                                                                                                                   |
|---------------|--------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------|
| `motd`        | `<red>Fidorial <white>\| <blue>Alternative Minecraft Server` | La description, en [MiniMessage](https://docs.advntr.dev/minimessage/format.html) (couleurs et décorations seulement). |
| `max-players` | `100`                                                        | Nombre maximum de joueurs connectés en même temps.                                                                     |

Un plugin peut changer les deux pendant que le serveur tourne avec `server().listing()`, ou répondre
différemment à chaque ping avec `ServerStatusRequestEvent` (voir
[Événements](/fr/guides/events/#personnaliser-la-liste-des-serveurs)).

### `general`

| Clé                        | Défaut    | Rôle                                                                                                                                                                                                                                   |
|----------------------------|-----------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `view-distance`            | `10`      | Distance de rendu annoncée aux clients, en chunks.                                                                                                                                                                                     |
| `send-distance`            | `10`      | Rayon des chunks réellement envoyés autour d'un joueur. Ne peut pas dépasser `view-distance`.                                                                                                                                          |
| `auto-save-seconds`        | `5`       | Intervalle entre deux sauvegardes automatiques.                                                                                                                                                                                        |
| `generation-cache-seconds` | `60`      | Combien de temps la génération garde ce qu'elle a préparé pour des chunks loin de tout joueur (leur relief, les chunks dont les décorations attendent un voisin). Plus bas, moins de mémoire. Vérifié à chaque sauvegarde automatique. |
| `plugins-path`             | `plugins` | Dossier d'où sont chargés les plugins.                                                                                                                                                                                                 |

### `worlds`

| Clé                     | Défaut                | Rôle                                                                                                               |
|-------------------------|-----------------------|--------------------------------------------------------------------------------------------------------------------|
| `path`                  | `world`               | Dossier qui contient les mondes.                                                                                   |
| `default-world`         | `minecraft:overworld` | Monde utilisé par défaut, par exemple pour faire apparaître les nouveaux joueurs.                                  |
| `level-seed`            | aléatoire             | Graine du générateur de monde par défaut, utilisée à la création du monde.                                         |
| `initial-enabled-packs` | `[minecraft:vanilla]` | Feature packs activés à la création du monde. Doit contenir `minecraft:vanilla`. Ignoré pour les mondes existants. |

### `threading`

Taille des pools de threads et découpage en régions. Laisse une valeur vide pour que le serveur la choisisse (les
tailles des pools dépendent du nombre de cœurs, `N`). Chaque valeur `*-workers` doit valoir au moins 1.
Les changements s'appliquent au redémarrage.

| Clé                    | Défaut               | Rôle                                                                                                                                                                                                                                                                                                                                                                                                                            |
|------------------------|----------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `region-workers`       | `N / 2` (au moins 2) | Threads qui tickent les [régions](/fr/guides/threads/).                                                                                                                                                                                                                                                                                                                                                                         |
| `chunk-workers`        | `N / 8` (au moins 2) | Chargement et génération des chunks.                                                                                                                                                                                                                                                                                                                                                                                            |
| `light-workers`        | `N / 8` (au moins 2) | Mises à jour de la lumière.                                                                                                                                                                                                                                                                                                                                                                                                     |
| `ai-workers`           | `N / 8` (au moins 2) | Recherche de chemin des mobs.                                                                                                                                                                                                                                                                                                                                                                                                   |
| `region-section-shift` | `5`                  | Taille des sections qui composent les [régions](/fr/guides/threads/#le-modèle), en puissance de deux : une section fait 2<sup>shift</sup> × 2<sup>shift</sup> chunks. `4` = 16×16, `5` = 32×32, `6` = 64×64. Des sections plus petites ajustent les régions au plus près de ce qui est chargé, donc des zones éloignées passent plus tôt sur des threads séparés ; des sections plus grandes changent moins souvent. De 0 à 10. |

### `resource-pack`

Envoyé aux joueurs à leur connexion. Laisse `url` vide pour ne rien envoyer.

| Clé        | Rôle                                                                 |
|------------|----------------------------------------------------------------------|
| `url`      | Adresse du pack.                                                     |
| `hash`     | SHA-1 du pack, en hexadécimal minuscule (facultatif mais conseillé). |
| `id`       | UUID du pack, généré au premier démarrage s'il manque.               |
| `required` | Expulser les joueurs qui refusent le pack.                           |
| `prompt`   | Message affiché avec la demande, en MiniMessage.                     |

### `code-of-conduct`

| Clé       | Défaut          | Rôle                                                                                       |
|-----------|-----------------|--------------------------------------------------------------------------------------------|
| `enabled` | `false`         | Afficher un écran de Code de conduite aux joueurs qui se connectent pour la première fois. |
| `path`    | `codeofconduct` | Dossier des textes. Des fichiers d'exemple y sont écrits au premier démarrage.             |

### `spark`

| Clé       | Défaut  | Rôle                                                                                   |
|-----------|---------|----------------------------------------------------------------------------------------|
| `enabled` | `true`  | Activer le profileur [spark](https://spark.lucko.me/) intégré et sa commande `/spark`. |
| `path`    | `spark` | Dossier des fichiers temporaires de spark.                                             |

### `ender-chest`

La taille des coffres de l'Ender des joueurs, choisie par permission (voir
[Items et inventaires](/fr/guides/items/#les-coffres-de-lender)).

| Clé            | Défaut  | Rôle                                                                                                                                                                                                                                                |
|----------------|---------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `default-rows` | `3`     | Rangées des joueurs qui n'ont aucune des permissions `fidorial.enderchest.rows.<one…six>`, de 1 à 6. Un joueur qui en a voit le plus de rangées qu'elles donnent, même moins que cette valeur.                                                      |
| `hidden-rows`  | `clear` | Ce que deviennent les items des rangées qu'un joueur ne voit plus. `clear` vide ces rangées quand le joueur ouvre son coffre de l'Ender (les items sont perdus, et logués) ; `keep` les garde hors de portée jusqu'à ce qu'il retrouve ces rangées. |

### `update-checker`

| Clé               | Défaut | Rôle                                                                                                                                                                                                                                             |
|-------------------|--------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `enabled`         | `true` | Chercher sur GitHub les nouveaux builds de Fidorial, au démarrage puis toutes les 6 heures. La console, et les joueurs qui ont `fidorial.updates.notify` à leur connexion, apprennent où les télécharger. Les builds locaux ne cherchent jamais. |
| `newer-minecraft` | `true` | Signaler aussi les builds pour une version de Minecraft plus récente, qui demandent aux joueurs un client plus récent. Un build plus récent pour la même version de Minecraft est toujours signalé ; `/version` montre les deux de toute façon.  |

## Réglages des mondes

Ces clés vont dans `fidorial-world-default.yaml` (tous les mondes) ou dans le `fidorial-world.yaml`
propre à un monde (ce monde seulement).

### `gameplay`

| Clé                                                         | Défaut                        | Rôle                                                                                                                                                                                                                         |
|-------------------------------------------------------------|-------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `pvp`                                                       | `true`                        | Les joueurs peuvent-ils se blesser entre eux.                                                                                                                                                                                |
| `default-game-mode`                                         | `survival`                    | Mode des joueurs qui se connectent pour la première fois : `survival`, `creative`, `adventure` ou `spectator`.                                                                                                               |
| `generate-structures`                                       | `true`                        | Générer les structures. N'a d'effet que si un data pack en fournit.                                                                                                                                                          |
| `spawn.x`, `spawn.y`, `spawn.z`, `spawn.yaw`, `spawn.pitch` | `8.5`, `-48`, `8.5`, `0`, `0` | Où apparaissent les nouveaux joueurs. Laissé à sa valeur par défaut sur un monde généré par bruit, le spawn est plutôt cherché une fois sur la terre ferme, près de l'origine. Toute autre valeur est utilisée telle quelle. |

### `storage`

| Clé                       | Défaut | Rôle                                                                                                                                                                                                                                                                                                                 |
|---------------------------|--------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `region-compression`      | `zlib` | Compression des chunks et des entités dans les fichiers de région (`.mca`) : `zlib` (le défaut de vanilla), `gzip`, `lz4` (bien plus rapide, fichiers plus gros), `none` (le plus rapide, le plus gros), ou `zstd` (plus petit, **illisible par vanilla**). Fidorial lit tous les formats, quel que soit le réglage. |
| `convert-existing-chunks` | `true` | Après un changement de `region-compression`, réécrire chaque chunk sauvegardé dans le nouveau format la prochaine fois qu'il se charge (une fois par changement, peut prendre du temps sur un grand monde). Avec `false`, les chunks ne sont convertis qu'au fil de leur chargement.                                 |

Pour ouvrir un monde avec vanilla après avoir utilisé `zstd`, repasse en `zlib` (ou `lz4`) et laisse le
monde se convertir d'abord.

### `redstone`

| Clé                              | Défaut                     | Rôle                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|----------------------------------|----------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `dust-implementation`            | `vanilla`                  | Comment la poudre de redstone calcule sa puissance. `vanilla` : chaque poudre se met à jour seule, dans un ordre qui dépend de sa position. `alternate-current` : [Alternate Current](https://github.com/SpaceWalkerRS/alternate-current) de Space Walker met à jour tout un réseau d'un coup, ce qui lag bien moins, dans un ordre qui suit le flux de puissance. Les circuits qui comptent sur l'ordre de vanilla, lié à la position, peuvent se comporter autrement. |
| `alternate-current.update-order` | `horizontal-first-outward` | Avec `alternate-current`, l'ordre de mise à jour des blocs autour d'une poudre : `horizontal-first-outward`, `horizontal-first-inward`, `vertical-first-outward`, `vertical-first-inward`.                                                                                                                                                                                                                                                                              |

### `mobs`

Ce que les mobs du monde ont le droit de faire. Les réglages qui laissent un mob changer des blocs ne
font que restreindre la règle du jeu `mob_griefing`, qui doit l'autoriser aussi.

| Clé                               | Défaut | Rôle                                                                                                           |
|-----------------------------------|--------|----------------------------------------------------------------------------------------------------------------|
| `creeper.explosions-break-blocks` | `true` | Les explosions de creeper cassent-elles des blocs. Elles blessent et repoussent les entités dans tous les cas. |
| `enderman.moves-blocks`           | `true` | Les endermen prennent-ils des blocs pour les reposer ailleurs. Celui qui en porte déjà un le garde.            |
| `silverfish.hides-in-blocks`      | `true` | Les poissons d'argent se glissent-ils dans la pierre et ses semblables, qui deviennent des blocs infestés.     |
| `zombie.breaks-doors`             | `true` | Les zombies capables de casser les portes en bois le font-ils (seulement en difficulté difficile).             |
| `zombie.converts-in-water`        | `true` | Un zombie gardé sous l'eau devient-il un noyé, et un zombie momifié ou givré un zombie.                        |
| `zombie.converts-in-powder-snow`  | `true` | Un zombie gardé dans la neige poudreuse devient-il un zombie givré, et un zombie momifié ou un noyé un zombie. |

Les réglages `zombie` s'appliquent aux zombies, zombies momifiés, noyés et zombies givrés.

### `blocks`

| Clé                         | Défaut  | Rôle                                                                                                                                                                                                                                                                  |
|-----------------------------|---------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `barrel.rows`               | `3`     | Rangées de cases de chaque tonneau du monde, de 1 à 6.                                                                                                                                                                                                                |
| `barrel.hidden-rows`        | `clear` | Ce que deviennent les items des rangées qu'un tonneau n'affiche plus une fois `rows` baissé : `clear` les vide quand un joueur ouvre le tonneau (perdus, et logués), `keep` les garde jusqu'à ce que `rows` remonte. Casser un tonneau répand tout dans les deux cas. |
| `hopper.transfer-cooldown`  | `8`     | Ticks qu'un entonnoir attend après avoir poussé ou tiré des items, de 1 à 1200 (8 dans vanilla). Ramasser les items posés au-dessus n'attend pas.                                                                                                                     |
| `hopper.items-per-transfer` | `1`     | Combien d'items d'une case un entonnoir déplace d'un coup, de 1 à 64 (1 dans vanilla).                                                                                                                                                                                |

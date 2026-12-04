# Le calendrier de Poupette

Un cadeau de Noël pour Poupette : un « calendrier de l'après » en forme de **maison en bois sous la neige, avec un toit en ardoise**. Elle a une fenêtre pour chaque jour de janvier, numérotée du rez-de-chaussée (le 1er) jusqu'aux lucarnes du toit (le 31). Derrière chaque fenêtre, il y a un petit mot, une photo ou un message vocal de quelqu'un de la famille.

- **Quand on touche une fenêtre**, elle s'ouvre et on zoome à l'intérieur, jusqu'à voir le mot, devant des rideaux, dans la lumière d'une lampe.
- **La porte d'entrée, avec sa couronne**, contient le mot de Noël de toute la famille. Avant le 1er janvier, la barre du bas affiche « Joyeux Noël, Poupette ! » et le nombre de jours qui restent.
- **En janvier**, la fenêtre du jour porte un ruban rouge. La barre du bas a un gros bouton « Ouvrir ma fenêtre du jour », qui amène à la bonne fenêtre et l'ouvre.
- **Les fenêtres ouvertes restent allumées**, avec leurs rideaux, et se relisent quand on veut. À la fin du mois, toute la maison est éclairée. Une fenêtre oubliée garde son ruban rouge, pour que Poupette puisse la rattraper.
- Un bouton **« Écouter »** lit le mot à voix haute. Si quelqu'un a enregistré un vrai message vocal, c'est ce message qui est joué.
- Les textes sont grands et la police est faite pour les personnes qui voient mal. Sur téléphone, la maison a 3 fenêtres par étage. Sur tablette et ordinateur, elle en a 5.

## Voir le prototype

Ouvre `index.html` dans un navigateur, Chrome ou Safari.

Pour voir toutes les fenêtres sans attendre janvier, ajoute `#apercu` à la fin de l'adresse. La date est alors simulée au 12 janvier.

## Remplir le calendrier

Il n'y a qu'**un seul fichier à modifier : `contenu.js`**. Chaque jour ressemble à ceci :

```js
8: {
  de: "Julie, ta petite-fille",
  texte: "On est à la montagne ! Il fait très froid mais c'est magnifique.",
  photo: "photos/jour-08.jpg"
},
```

- `de` : qui envoie le mot. Ce qui est avant la virgule sert au nom lu à voix haute (« Julie »).
- `texte` : le mot. `\n` permet de passer à la ligne.
- `photo` : facultatif. C'est le nom d'une photo rangée dans le dossier `photos/`.
- `audio` : facultatif. C'est un message vocal en `.mp3`, rangé dans un dossier `sons/`.

Si un jour reste vide, Poupette voit le « mot par défaut » (« Aujourd'hui, on pense tous très fort à toi »).

**Les mots actuels sont des exemples.** Quand tout est rempli, mets `exemple: false` pour retirer la petite note en bas de page.

### Photos

- Format JPEG ou PNG, de préférence moins de 2 Mo. Une photo de téléphone réduite suffit largement.
- Donne aux fichiers des noms simples, sans espaces ni accents : `jour-08.jpg`, `jour-15.jpg`…
- Les dessins des enfants passent très bien : il suffit de les prendre en photo.

### Messages vocaux

- Enregistre-les au format `.mp3`. Les mémos vocaux de l'iPhone sont en `.m4a` : il faut les convertir en `.mp3`, par exemple avec un convertisseur en ligne.
- Une minute maximum, c'est mieux : court et tendre.

## La voix du bouton « Écouter »

Le bouton « Écouter » prend automatiquement la voix française la plus naturelle de l'appareil.

- **Le plus humain : un vrai message vocal.** Chacun peut enregistrer son mot avec son téléphone (dictaphone, mémo vocal ou message WhatsApp) et me l'envoyer. Poupette entendra alors la vraie voix de la personne au lieu d'une voix de synthèse. C'est le champ `audio` décrit plus haut.
- **Sur iPad ou iPhone**, on peut installer une voix bien plus naturelle, gratuitement : *Réglages → Accessibilité → Contenu énoncé → Voix → Français*, puis télécharger une voix « améliorée » ou « premium » (par exemple Audrey ou Thomas). L'application la choisira toute seule.
- **Sur Android**, la voix « Google français » est déjà assez naturelle. Si elle sonne robotique : *Paramètres → Synthèse vocale* (ou *Sortie de la synthèse vocale*) → moteur Google → installer les données vocales en français.

## Organiser la famille

Message à envoyer sur le groupe de la famille :

> Coucou tout le monde ! Pour Noël, je prépare une surprise pour Poupette : une application en forme de maison, avec une fenêtre à ouvrir chaque jour de janvier, comme un calendrier de l'Avent. Derrière chaque fenêtre, il y aura un petit mot, une photo ou un message vocal de l'un de nous.
>
> Je vous ai attribué des jours (voir ci-dessous). Pour chaque jour, envoyez-moi **avant le 18 décembre** :
> - un petit mot (2 à 5 phrases : un souvenir, une blague, une question à lui poser, un mot d'amour…)
> - et, si vous voulez, une photo ou un message vocal (Poupette entendra votre vraie voix !)
>
> Chut, c'est une surprise ! 🤫

Planning à remplir (environ 4 à 5 jours par personne) :

| Jour | Qui | Reçu ? |
|---|---|---|
| Noël | Toute la famille | |
| 1 | Toute la famille | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |
| 6 (Épiphanie) | | |
| 7 | | |
| 8 | | |
| 9 | | |
| 10 | | |
| 11 | | |
| 12 | | |
| 13 | | |
| 14 | | |
| 15 | | |
| 16 | | |
| 17 | | |
| 18 | | |
| 19 | | |
| 20 | | |
| 21 | | |
| 22 | | |
| 23 | | |
| 24 | | |
| 25 | | |
| 26 | | |
| 27 | | |
| 28 | | |
| 29 | | |
| 30 | | |
| 31 | Toute la famille | |

Idées de mots : un souvenir avec elle, une question sur sa vie (« comment as-tu rencontré Papi ? »), une blague des petits, une photo du quotidien, une recette qu'on a refaite, un « merci pour… », un petit défi (« appelle Léo, il a une surprise »).

## Installer sur la tablette de Poupette

Une fois l'application en ligne :

- **iPad ou iPhone (Safari)** : ouvre le lien, touche le bouton Partager, puis « Sur l'écran d'accueil ».
- **Android (Chrome)** : ouvre le lien, touche le menu ⋮, puis « Ajouter à l'écran d'accueil ».

Une icône « Calendrier » apparaît alors, comme une vraie application. Les fenêtres ouvertes sont retenues sur la tablette.

## Mettre en ligne

L'application est faite de simples fichiers : il suffit de les héberger sur un service de pages web gratuit, comme GitHub Pages ou Netlify.

Attention à la vie privée : toute personne qui a le lien peut voir les photos. Ne le partage qu'avec Poupette et la famille.

## Avant de l'offrir

- [ ] Tous les jours sont remplis dans `contenu.js`
- [ ] `exemple: false`
- [ ] `annee` correspond bien au mois de janvier qui arrive
- [ ] Vérification de toutes les fenêtres avec `#apercu`
- [ ] Application installée sur l'écran d'accueil de la tablette
- [ ] Le jour de Noël, montrer à Poupette le bouton « Ouvrir la porte de Noël » 🎄

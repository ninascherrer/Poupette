/*
  CONTENU DU CALENDRIER : c'est le seul fichier à modifier.

  Pour chaque jour, on écrit :
    de     : qui envoie le mot (ex. "Julie, ta petite-fille")
    texte  : le petit mot (on peut passer à la ligne avec \n)
    photo  : (facultatif) le chemin d'une photo rangée dans le dossier photos/
    audio  : (facultatif) le chemin d'un message vocal .mp3 rangé dans le dossier sons/

  Attention : chaque bloc se termine par une virgule, et les textes sont entre guillemets "...".
  Si un jour est vide, Poupette verra le « motParDefaut ».

  Les mots ci-dessous sont des EXEMPLES : remplace-les par les vrais,
  puis passe « exemple » à false.
*/
window.CALENDRIER = {
  pourQui: "Poupette",
  annee: 2027,
  mois: 1,
  exemple: true,

  // Jour affiché en mode aperçu (adresse terminée par #apercu)
  jourApercu: 12,

  motDeNoel: {
    de: "Toute la famille",
    texte: "Joyeux Noël Poupette !\nCette année, ton cadeau dure tout un mois. Chaque jour de janvier, une nouvelle fenêtre de la maison s’ouvrira sur un petit mot ou une photo de l’un de nous.\nComme ça, même quand on est loin, on est un peu avec toi tous les jours. On t’aime."
  },

  motParDefaut: {
    de: "Toute la famille",
    texte: "Aujourd’hui, on pense tous très fort à toi."
  },

  jours: {
    1: {
      de: "Toute la famille",
      texte: "Bonne année Poupette ! Première fenêtre, premier jour de l’année. On te souhaite plein de santé, de rires et de bons repas tous ensemble."
    },
    2: {
      de: "Claire, ta fille",
      texte: "Merci pour ce Noël, Maman. Ta bûche était encore meilleure que l’an dernier, et je ne pensais pas que c’était possible. Tu me donnes la vraie recette ? Pas celle où tu oublies un ingrédient exprès."
    },
    3: {
      de: "Léo, ton arrière-petit-fils",
      texte: "J’ai fait un dessin de toi et moi dans ton jardin. Le soleil est très jaune parce que tu es très gentille.\n(Léo, 6 ans, avec l’aide de maman pour écrire)",
      photo: "photos/dessin-leo.svg"
    },
    4: {
      de: "Thomas, ton petit-fils",
      texte: "Coucou Poupette ! Premier lundi de l’année, c’est la reprise des cours. Je pense à tes crêpes pour me donner du courage. Je t’appelle dimanche, promis."
    },
    5: {
      de: "Marc, ton fils",
      texte: "Tu te souviens de l’hiver où il avait tellement neigé qu’on avait fait de la luge dans une bassine ? Je n’ai jamais autant ri. Merci pour toutes les bêtises que tu nous laissais faire."
    },
    6: {
      de: "Emma, ta petite-fille",
      texte: "C’est l’Épiphanie ! J’espère que tu trouveras la fève dans ta galette. Si tu l’as, tu dois porter la couronne toute la journée, c’est la règle."
    },
    7: {
      de: "Sophie, ta belle-fille",
      texte: "Merci de m’avoir toujours accueillie comme ta propre fille. Ta maison est un des seuls endroits où je me sens chez moi dès que je passe la porte."
    },
    8: {
      de: "Julie, ta petite-fille",
      texte: "On est à la montagne ! Il fait très froid mais c’est magnifique. Léo a fait sa première descente sans tomber. Enfin, presque.",
      photo: "photos/montagne.svg"
    },
    9: {
      de: "Thomas, ton petit-fils",
      texte: "Petite question pour toi : quel a été ton tout premier travail ? Tu me raconteras la prochaine fois que je t’appelle, j’ai très envie de savoir."
    },
    10: {
      de: "Claire, ta fille",
      texte: "Aujourd’hui c’est dimanche : mets ta chanson préférée et danse un peu dans le salon. Personne ne regarde. Enfin, on aimerait bien voir !"
    },
    11: {
      de: "Léo, ton arrière-petit-fils",
      texte: "Poupette, je sais faire mes lacets tout seul maintenant. Je te montrerai quand on viendra."
    },
    12: {
      de: "Marc, ton fils",
      texte: "Petit rappel du jour : bois ton verre d’eau, mets ton gilet, et appelle-moi si tu as besoin de quoi que ce soit. N’importe quand. Vraiment."
    },
    13: {
      de: "Emma, ta petite-fille",
      texte: "J’ai eu 17 en rédaction ! Le sujet, c’était « une personne qui t’inspire ». Devine de qui j’ai parlé…"
    },
    14: {
      de: "Julie, ta petite-fille",
      texte: "S’il pleut aujourd’hui, voici un rayon de soleil : je repense à nos goûters dans ta cuisine, chocolat chaud et tartines. C’est encore mon odeur préférée au monde."
    },
    15: {
      de: "Sophie, ta belle-fille",
      texte: "J’ai essayé ton gâteau au yaourt. Il est un peu de travers, mais Marc en a repris trois fois.",
      photo: "photos/gateau.svg"
    },
    16: {
      de: "Thomas, ton petit-fils",
      texte: "Tu sais que tu es la seule personne à qui j’écris encore des lettres ? Bon, celle-là est sur une tablette, mais ça compte quand même."
    },
    17: {
      de: "Claire, ta fille",
      texte: "En rangeant le grenier, on a retrouvé l’album rouge. Il y a une photo de toi à 20 ans : tu étais tellement belle. Tu l’es toujours."
    },
    18: {
      de: "Léo, ton arrière-petit-fils",
      texte: "Blague du jour : qu’est-ce qui est jaune et qui attend ?\nJonathan !\n(Je l’ai apprise à l’école, je la trouve trop drôle.)"
    },
    19: {
      de: "Marc, ton fils",
      texte: "Le mois prochain, on vient déjeuner chez toi. Interdiction de préparer quoi que ce soit : cette fois, c’est nous qui cuisinons. Si, si."
    },
    20: {
      de: "Emma, ta petite-fille",
      texte: "Ton conseil de l’été dernier, « ne te couche jamais fâchée », m’a vraiment servi cette semaine. Merci Poupette."
    },
    21: {
      de: "Julie, ta petite-fille",
      texte: "Défi du jour : ouvre ta fenêtre cinq minutes et écoute les oiseaux. Ensuite, raconte-moi ce que tu as entendu !"
    },
    22: {
      de: "Thomas, ton petit-fils",
      texte: "Je regardais mes photos de l’été chez toi, au bord de la mer. Vivement les prochaines vacances avec toi.",
      photo: "photos/mer.svg"
    },
    23: {
      de: "Sophie, ta belle-fille",
      texte: "Une pensée pour toi en ce samedi. On a planté des bulbes de tulipes dans le jardin. Au printemps, je t’enverrai la photo."
    },
    24: {
      de: "Claire, ta fille",
      texte: "Tu m’as appris à coudre, à cuisiner, à dire merci et à ne jamais abandonner. Je ne te l’ai jamais assez dit : merci Maman."
    },
    25: {
      de: "Léo, ton arrière-petit-fils",
      texte: "Je t’aime gros comme la Terre. Non, gros comme l’univers. Non, encore plus gros que ça."
    },
    26: {
      de: "Marc, ton fils",
      texte: "Tu as remarqué ? Il fait jour un peu plus tard le soir. Le printemps approche, et avec lui les apéritifs dans ton jardin."
    },
    27: {
      de: "Emma, ta petite-fille",
      texte: "J’apprends à tricoter avec une vidéo sur internet, mais ce n’est pas pareil qu’avec toi. Tu veux bien me donner un cours la prochaine fois ?"
    },
    28: {
      de: "Julie, ta petite-fille",
      texte: "Question pour toi : quelle était ta chanson pour danser quand tu avais 20 ans ? Je veux l’écouter."
    },
    29: {
      de: "Thomas, ton petit-fils",
      texte: "Je suis fier d’être ton petit-fils. Voilà, c’est dit."
    },
    30: {
      de: "Sophie et Marc",
      texte: "Ce soir, soirée jeux de société à la maison. On va jouer au Scrabble en pensant à toi, et on va sûrement perdre : la championne, c’est toi."
    },
    31: {
      de: "Toute la famille",
      texte: "Dernière fenêtre, tout en haut de la maison ! Le calendrier est terminé, mais pas les mots doux : on va continuer à t’écrire, à t’appeler et à venir te voir.\nMerci d’être notre Poupette. On t’aime très fort."
    }
  }
};

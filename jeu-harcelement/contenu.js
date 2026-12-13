/* ============================================================
   CONTENU DU JEU — c'est ICI que vous « nourrissez » l'application.
   Ajoutez vos scénarios, vos comportements à adopter / à éviter,
   et citez la source (ex. conférence, livre, auteur) dans "source".
   Aucune modification du code du jeu n'est nécessaire.

   ⚠ Contenu de départ GÉNÉRIQUE (recommandations courantes de
   prévention du harcèlement scolaire). Il ne reproduit PAS les
   propos de Dr Naif Nahar : copiez ses conseils exacts dans les
   champs ci-dessous et mettez  source: "Dr Naif Nahar, <titre>".
   ============================================================ */
window.CONTENU = {

  titre: "Les Super-Boucliers",
  numeros: [
    { n: "3020", t: "Non au harcèlement (France)" },
    { n: "3018", t: "Harcèlement sur internet (France)" }
  ],

  /* ---------- Mini-jeu « Feu tricolore » ----------
     feu: "vert" = à adopter · "rouge" = à éviter                  */
  comportements: [
    { texte: "Dire « Stop, ça me blesse » d'une voix ferme", feu: "vert",  source: "Générique" },
    { texte: "Parler à un adulte de confiance",               feu: "vert",  source: "Générique" },
    { texte: "Rester avec un groupe d'amis",                  feu: "vert",  source: "Générique" },
    { texte: "Aider un camarade qui est seul",                feu: "vert",  source: "Générique" },
    { texte: "Garder une preuve (message, capture)",          feu: "vert",  source: "Générique" },
    { texte: "Respirer et s'éloigner calmement",              feu: "vert",  source: "Générique" },
    { texte: "Se moquer d'un camarade pour faire rire",       feu: "rouge", source: "Générique" },
    { texte: "Répandre une rumeur",                           feu: "rouge", source: "Générique" },
    { texte: "Se battre pour se venger",                      feu: "rouge", source: "Générique" },
    { texte: "Rire pour ne pas être le prochain",             feu: "rouge", source: "Générique" },
    { texte: "Garder le secret tout seul",                    feu: "rouge", source: "Générique" },
    { texte: "Partager une photo gênante",                    feu: "rouge", source: "Générique" }
  ],

  /* ---------- Histoires ----------
     perso : qui embête (🦊 Rusé, 🐻 Costaud, 🐍 Serpent…)
     choix : 3 réactions. score : 2 = super · 1 = correct · 0 = à éviter
     tolerer : true si la situation est une taquinerie à gérer soi-même
               (fausse alerte), false si c'est du harcèlement.       */
  histoires: [
    {
      id: "moquerie",
      niveau: 1,
      lieu: "Dans la cour de récré",
      scene: "Max se moque des lunettes de Lou devant tout le monde. Il recommence chaque jour.",
      parle: "Hé, quatre-yeux !",
      perso: "ours",
      tolerer: false,
      choix: [
        { texte: "Dire « Stop ! » fermement, puis s'éloigner vers des amis", score: 2,
          retour: "Bravo ! Une voix calme et ferme, puis tu rejoins ton groupe. Tu n'es pas seul." },
        { texte: "Répondre par une insulte encore plus forte",               score: 0,
          retour: "Ça donne de l'énergie à celui qui embête, et ça peut te mettre en difficulté." },
        { texte: "Ne rien dire et tout garder pour soi",                      score: 1,
          retour: "Ignorer une fois peut aider, mais si ça se répète, il faut en parler à un adulte." }
      ]
    },
    {
      id: "rumeur",
      niveau: 1,
      lieu: "Dans la classe",
      scene: "Rusé raconte à tout le monde que Lou a dit du mal de ses amis. C'est faux !",
      parle: "Lou a dit que vous êtes nuls !",
      perso: "renard",
      tolerer: false,
      choix: [
        { texte: "Aller voir ses amis calmement : « C'est faux, je peux t'expliquer »", score: 2,
          retour: "Super ! Tu rétablis la vérité sans te fâcher. Les vrais amis écoutent." },
        { texte: "Mentir à son tour pour se venger",                                    score: 0,
          retour: "Mentir en retour, c'est rentrer dans le jeu du menteur. Garde la vérité de ton côté." },
        { texte: "Demander de l'aide à l'enseignant si la rumeur continue",              score: 2,
          retour: "Excellent réflexe : un adulte peut arrêter une rumeur qui grossit." }
      ]
    },
    {
      id: "taquinerie",
      niveau: 1,
      lieu: "Au jeu de ballon",
      scene: "Zoé, ta copine, te dit en rigolant « Tu cours comme un escargot ! » puis elle te passe le ballon et vous riez ensemble.",
      parle: "Haha, allez, passe-moi la balle !",
      perso: "chat",
      tolerer: true,
      choix: [
        { texte: "Rire aussi : c'est une blague entre amis, personne n'est blessé", score: 2,
          retour: "Juste ! Une blague où tout le monde rit, une seule fois, entre amis, ce n'est pas du harcèlement." },
        { texte: "Aller se plaindre à la maîtresse tout de suite",                   score: 0,
          retour: "Ici ce n'est pas méchant. Mais si ça te blessait, tu pourrais dire à Zoé « Ça ne me plaît pas »." },
        { texte: "Bouder et arrêter de lui parler",                                  score: 1,
          retour: "Si ça te gêne, dis-le simplement. Le dialogue est plus fort que la bouderie." }
      ]
    },
    {
      id: "groupe",
      niveau: 2,
      lieu: "À la cantine",
      scene: "Des élèves rient d'un camarade, Noé, qui est seul. Ils attendent que tu rigoles aussi.",
      parle: "Regarde, il est tout seul !",
      perso: "serpent",
      tolerer: false,
      choix: [
        { texte: "Aller t'asseoir avec Noé et l'inviter à jouer",       score: 2,
          retour: "Magnifique ! Être un « défenseur » aide énormément. Un seul geste change tout." },
        { texte: "Rire avec eux pour ne pas être embêté",               score: 0,
          retour: "Rire avec eux, c'est encourager. Tu peux faire autrement, même en petit." },
        { texte: "Prévenir un adulte de la cantine, discrètement",      score: 2,
          retour: "Ce n'est pas « balancer » : c'est protéger quelqu'un. Courage !" }
      ]
    },
    {
      id: "ecran",
      niveau: 2,
      lieu: "Sur le téléphone",
      scene: "Tu reçois des messages méchants dans un groupe de discussion, et quelqu'un partage une photo gênante de toi.",
      parle: "Regardez sa tête sur la photo 😂",
      perso: "renard",
      tolerer: false,
      choix: [
        { texte: "Faire une capture d'écran, ne pas répondre, et montrer à un adulte", score: 2,
          retour: "Parfait ! Les preuves aident. Tu peux aussi appeler le 3018 (en France)." },
        { texte: "Répondre avec des insultes au milieu du groupe",                      score: 0,
          retour: "Répondre en colère aggrave souvent la situation et peut se retourner contre toi." },
        { texte: "Supprimer les messages sans rien dire à personne",                    score: 1,
          retour: "Tu as raison de te protéger, mais garde une preuve avant de supprimer et parle-en." }
      ]
    },
    {
      id: "bousculade",
      niveau: 2,
      lieu: "Dans le couloir",
      scene: "Max te bouscule et prend ton goûter, encore une fois cette semaine.",
      parle: "Donne-moi ça !",
      perso: "ours",
      tolerer: false,
      choix: [
        { texte: "Se battre pour récupérer son goûter",                       score: 0,
          retour: "Les coups risquent de blesser et de te mettre en tort. Ta sécurité d'abord !" },
        { texte: "Rester près des adultes et tout raconter à ses parents ou à l'école", score: 2,
          retour: "Excellent ! Quand c'est répété et qu'on a peur, il faut un adulte. Ce n'est pas ta faute." },
        { texte: "Lui donner son goûter pour avoir la paix",                  score: 1,
          retour: "Ça arrive de céder pour se protéger, mais ça recommencera. Parle-en vite à un adulte." }
      ]
    }
  ],

  /* ---------- « Que dirais-tu ? » : choisir la bonne phrase ----------
     perso : celui qui parle · parle : sa phrase · choix : 3 réponses (score 2/1/0) */
  phrases: [
    { niveau:1, lieu:"Dans la cour", scene:"Max te dit : « Tu es nul, personne ne veut jouer avec toi ! »",
      parle:"Personne ne veut jouer avec toi !", perso:"ours",
      choix:[
        { texte:"« Stop. Ce que tu dis me blesse. »", score:2, retour:"Une phrase courte, calme et claire : c'est la plus forte." },
        { texte:"« Et toi, tu es encore plus nul ! »", score:0, retour:"Une insulte en retour fait grandir la dispute." },
        { texte:"« Peut-être que tu as raison… »",      score:0, retour:"Non ! Ce que dit Max est faux. Tu comptes autant que les autres." } ] },
    { niveau:1, lieu:"En classe", scene:"Rusé répète une rumeur fausse sur toi.",
      parle:"J'ai entendu que tu as triché !", perso:"renard",
      choix:[
        { texte:"« C'est faux. Demande à la maîtresse si tu veux. »", score:2, retour:"Tu dis la vérité sans te mettre en colère." },
        { texte:"« Je vais raconter pire sur toi ! »",                 score:0, retour:"Se venger, c'est rentrer dans le jeu des rumeurs." },
        { texte:"« Chut ! Ne dis rien à personne… »",                  score:1, retour:"Tu veux te protéger, mais la rumeur a besoin d'être corrigée : parle à un adulte." } ] },
    { niveau:2, lieu:"Sur le chat de classe", scene:"Quelqu'un publie une photo moqueuse de toi.",
      parle:"Trop drôle, regardez ça 😂", perso:"serpent",
      choix:[
        { texte:"Capture d'écran, pas de réponse, et j'en parle à un adulte.", score:2, retour:"Garder la preuve et demander de l'aide : le bon réflexe." },
        { texte:"« Supprime ça ou je te frappe ! »",                          score:0, retour:"Les menaces te mettent en tort. Garde ton calme." },
        { texte:"Je ris aussi pour faire comme si de rien n'était.",           score:1, retour:"On comprend l'envie, mais cacher sa peine n'arrête pas le problème." } ] }
  ],

  /* ---------- « Défi du défenseur » : aider un camarade seul ---------- */
  defis: [
    { niveau:1, lieu:"Dans la cour", scene:"Noé est seul dans un coin, la tête baissée. Tout le monde l'a laissé de côté.",
      parle:"Personne ne veut de moi…", perso:"chat",
      choix:[
        { texte:"Aller le voir : « Tu veux jouer avec nous ? »", score:2, retour:"Un geste simple peut changer toute sa journée !" },
        { texte:"Passer sans rien dire",                          score:0, retour:"Ne rien faire, c'est laisser Noé tout seul. Un petit mot suffit." },
        { texte:"Lui crier de nous rejoindre de loin",            score:1, retour:"Bonne intention ! Mais s'approcher gentiment est encore mieux." } ] },
    { niveau:1, lieu:"À la cantine", scene:"Des élèves se moquent de Noé. Tu n'es pas d'accord, mais tu as un peu peur.",
      parle:"Ha ha ! Regardez-le !", perso:"ours",
      choix:[
        { texte:"M'asseoir à côté de Noé, et dire : « Arrêtez, ce n'est pas drôle. »", score:2, retour:"Même un seul défenseur rend les autres moins forts." },
        { texte:"Aller chercher un adulte tout de suite",                              score:2, retour:"Très courageux : ce n'est pas « balancer », c'est protéger." },
        { texte:"Rire un peu avec eux pour ne pas être embêté",                        score:0, retour:"Rire encourage ceux qui embêtent. Tu peux faire autrement." } ] },
    { niveau:2, lieu:"Le soir sur le téléphone", scene:"Dans le groupe, tout le monde envoie des messages méchants sur Noé.",
      parle:"Envoie aussi un message, toi !", perso:"renard",
      choix:[
        { texte:"Ne pas participer, écrire à Noé pour le soutenir, et prévenir un adulte", score:2, retour:"Tu es un vrai défenseur ! Un message gentil peut sauver sa soirée." },
        { texte:"Envoyer un petit message, juste un seul",                                  score:0, retour:"Un seul message fait mal et compte avec les autres." },
        { texte:"Quitter le groupe sans rien dire",                                         score:1, retour:"Tu te protèges, mais Noé reste seul. Dis-le à un adulte." } ] }
  ],

  /* ---------- Règles d'or (affichées à la fin) ---------- */
  regles: [
    { icone: "✋", titre: "STOP", texte: "Dis non d'une voix calme et ferme." },
    { icone: "🚶", titre: "MARCHE", texte: "Éloigne-toi vers un groupe d'amis ou un adulte." },
    { icone: "🗣️", titre: "PARLE", texte: "Raconte à un adulte de confiance, autant de fois qu'il faut." }
  ],

  /* ---------- Le test « Taquinerie ou harcèlement ? » ---------- */
  critereHarcelement: [
    "Ça se répète",
    "Ça blesse ou fait peur",
    "L'autre n'a pas de moyen de se défendre",
    "On rit DE toi, pas AVEC toi"
  ]
};

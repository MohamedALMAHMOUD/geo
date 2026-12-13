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

// Scénario complet, personnages, objets, indices, embranchements et 5 fins

export const CHARACTERS = {
  margot: {
    id: 'margot',
    name: 'Margot Le Gall',
    role: 'Patronne de la vedette Le Cormoran',
    bio: 'Sœur d’Yvon, le second disparu de L’Albatros. Elle connaît chaque roche de Kermor par son bruit dans le brouillard et ne croit plus un mot de la capitainerie.',
    palette: { bg: '#162730', hair: '#1d1a1a', coat: '#3c5f66', skin: '#d8b49b', accent: '#d6984e' },
  },
  kern: {
    id: 'kern',
    name: 'Dr Henri Kern',
    role: 'Médecin retraité et ancien océanographe',
    bio: 'Installé face au port depuis quinze ans. Il a signé jadis des études bathymétriques pour le ministère, mais son nom réapparaît sur des dossiers que personne n’évoque plus.',
    palette: { bg: '#202226', hair: '#9fa4a8', coat: '#41464d', skin: '#d7beaa', accent: '#8ca9ad' },
  },
  nolan: {
    id: 'nolan',
    name: 'Nolan Varen',
    role: 'Technicien radio des Phares et Balises',
    bio: 'Arrivé par hélicoptère le matin même du naufrage pour réparer la panne. Calme, méthodique, équipé d’un matériel de cryptage qui n’a rien à faire dans un phare breton.',
    palette: { bg: '#1d1c24', hair: '#2e2521', coat: '#2b333d', skin: '#cfab93', accent: '#cf7265' },
  },
  tanguy: {
    id: 'tanguy',
    name: 'Tanguy Morvan',
    role: 'Gardien officiel du phare de Kermor',
    bio: 'Vingt-deux ans de quart sur le caillou. C’est lui qui vous a posté l’avertissement trois jours avant son silence radio.',
    palette: { bg: '#1e201b', hair: '#c9c6be', coat: '#a67b3d', skin: '#cfa689', accent: '#e7b06d' },
  },
};

export const MEDIA_ASSETS = {
  postcard: '/src/assets/images/kermor_postcard_clue_1798021144242.jpg',
  tape: '/src/assets/images/kermor_evidence_tape_1798021144367.jpg',
  journal: '/src/assets/images/kermor_journal_1979_1798021144648.jpg',
  keys: '/src/assets/images/kermor_fresnel_key_1798021145244.jpg',
  vial: '/src/assets/images/kermor_toxic_vial_1798021145384.jpg',
  radio: '/src/assets/images/kermor_radio_448_1798021145733.jpg',
};

export const ITEMS = {
  carte_postale: {
    id: 'carte_postale',
    name: 'Carte postale de Tanguy',
    origin: 'Postée à Brest le 12 novembre',
    image: MEDIA_ASSETS.postcard,
    imageAlt: 'Carte postale ancienne du phare dans la tempête, posée sur une ardoise mouillée près d’une lanterne.',
    artifactType: 'postcard',
    stamp: 'Pièce A · Postée 72 h avant le naufrage',
    description:
      'Au dos d’une vue jaunie du phare par beau temps, une écriture tremblée : « La lumière ne s’éteint pas pour rien. Ne crois pas la capitainerie. Demande à Margot où dort le câble. »',
    backText:
      '« Claire — Si tu reçois ceci et que la lanterne s’éteint, ne crois ni la capitainerie ni l’homme venu par hélicoptère. Demande à Margot où dort le câble de la galerie basse. — Tanguy »',
    backDate: 'Brest · 12 nov. 1987',
  },
  passe_capitainerie: {
    id: 'passe_capitainerie',
    name: 'Passe en laiton',
    origin: 'Taverne L’Ancre Noire',
    image: MEDIA_ASSETS.keys,
    imageAlt: 'Deux clés anciennes en laiton et en fer patiné reposant sur du granit breton humide.',
    artifactType: 'artifact',
    stamp: 'Pièce B · Gravée P.B.',
    description:
      'Un passe-partout lourd gravé des initiales P.B. Il ouvre la plupart des serrures de service du phare et de l’appentis du générateur.',
  },
  carnet_1979: {
    id: 'carnet_1979',
    name: 'Journal acoustique de 1979',
    origin: 'Dispensaire du Dr Kern',
    image: MEDIA_ASSETS.journal,
    imageAlt: 'Cahier océanographique ouvert de 1979 montrant des courbes sonar et une carte bathymétrique de fosse.',
    artifactType: 'document',
    stamp: 'Archive 1979 · Relevé confidentiel',
    description:
      'Un cahier quadrillé couvert de courbes de fréquences basses. Kern y note la découverte d’une faille résonante sous le plateau de Kermor, capable de renvoyer un écho à plus de deux cents milles.',
    annotation: 'Note marginale au crayon : « Ne jamais activer le transducteur sous 20 Hz à marée haute — résonance mesurée jusqu’à Plymouth. »',
  },
  cle_citerne: {
    id: 'cle_citerne',
    name: 'Clé de la galerie maritime',
    origin: 'Remise par Margot ou découverte sous la trappe',
    image: MEDIA_ASSETS.keys,
    imageAlt: 'Clé en fer ancienne couverte d’humidité marine posée sur le granit.',
    artifactType: 'artifact',
    stamp: 'Accès · Ancien sémaphore',
    description:
      'Une longue clé de fer huilée. Tanguy s’en servait pour inspecter l’ancien couloir du sémaphore creusé dans le granit sous la cour.',
  },
  pince_coupe: {
    id: 'pince_coupe',
    name: 'Pince coupante isolée',
    origin: 'Appentis du générateur',
    image: MEDIA_ASSETS.tape,
    imageAlt: 'Pince coupante tachée de graisse noire à côté d’un boîtier étanche et d’une bobine magnétique.',
    artifactType: 'artifact',
    stamp: 'Scellé PV-7 · Graisse fraîche',
    description:
      'Une pince professionnelle encore enduite de graisse noire fraîche. Sur le manche est frappé le code PV-7 : le même marquage que sur la caisse de Nolan Varen.',
  },
  fiole_echantillon: {
    id: 'fiole_echantillon',
    name: 'Fiole d’eau irisée',
    origin: 'Cale de Kermor',
    image: MEDIA_ASSETS.vial,
    imageAlt: 'Fiole en verre bouchée de liège contenant une eau sombre aux reflets cuivrés sur de l’ardoise mouillée.',
    artifactType: 'artifact',
    stamp: 'Prélèvement · Récif nord',
    description:
      'Prélevée entre deux blocs de granit près des débris de L’Albatros. Le liquide laisse une pellicule cuivrée qui pique les yeux et n’a rien à voir avec du simple gazole.',
  },
  bobine_magnetique: {
    id: 'bobine_magnetique',
    name: 'Bobine magnétique originale',
    origin: 'Refuge de Tanguy',
    image: MEDIA_ASSETS.tape,
    imageAlt: 'Bobine magnétique analogique dans un boîtier étanche en métal humide.',
    artifactType: 'audio',
    stamp: 'Bande VHF · 02 h 14 à 02 h 47',
    description:
      'L’enregistrement intégral des échanges VHF de la nuit du naufrage. On y entend clairement l’ordre donné à la passerelle de L’Albatros d’éteindre son transpondeur.',
    transcript: [
      '[02:14] PASSERELLE ALBATROS — « Kermor, confirmez votre optique. On ne voit plus le faisceau dans le grain. »',
      '[02:16] CANAL 448 kHz — « Coupez le transpondeur. Maintenez le cap 312 jusqu’à la fosse. Le remorqueur Valmy couvre la sortie. »',
      '[02:19] TANGUY MORVAN — « Ici le phare ! Ils ont sectionné le câble en bas… quelqu’un m’entend ? »',
      '[02:21] CANAL 448 kHz — « Silence radio immédiat. Aucune alerte ne quitte l’îlot. »',
    ],
  },
  cle_lanterne: {
    id: 'cle_lanterne',
    name: 'Clé d’amorçage de Fresnel',
    origin: 'Cuisine du gardien ou chambre de veille',
    image: MEDIA_ASSETS.keys,
    imageAlt: 'Clé en laiton massif gravée reposant sur la roche humide.',
    artifactType: 'artifact',
    stamp: 'Optique · Verrou manuel',
    description:
      'Un cylindre de cuivre brossé indispensable pour court-circuiter le verrou de sécurité manuel et rallumer la grande lampe de la lanterne.',
  },
  coordonnees_semaphore: {
    id: 'coordonnees_semaphore',
    name: 'Plaque des coordonnées du sémaphore',
    origin: 'Salle des archives souterraines',
    image: MEDIA_ASSETS.journal,
    imageAlt: 'Relevé acoustique et tracé de la fosse des Sept-Îles à côté d’un compas en laiton.',
    artifactType: 'document',
    stamp: 'Azimut 312° · 18,4 Hz',
    description:
      'Une plaque rivetée indiquant l’azimut 312° et la fréquence de résonance 18,4 Hz du puits hydrophone scellé sous Kermor depuis 1979.',
    annotation: 'Transmission sismique directe : impossible à brouiller par les relais radio côtiers.',
  },
};

export const CLUES = {
  message_tanguy: {
    id: 'message_tanguy',
    title: 'L’avertissement du gardien',
    image: MEDIA_ASSETS.postcard,
    imageAlt: 'Carte postale jaunie du phare de Kermor sous la pluie.',
    stamp: 'Indice 01 · Correspondance',
    summary:
      'Tanguy Morvan a posté sa carte avant la panne officielle. Il s’attendait déjà à ce que la lumière soit coupée.',
  },
  manifeste_faux: {
    id: 'manifeste_faux',
    title: 'Un manifeste falsifié',
    image: MEDIA_ASSETS.vial,
    imageAlt: 'Échantillon sombre et chaînes rouillées provenant de la zone du naufrage.',
    stamp: 'Indice 02 · Cargaison',
    summary:
      'La capitainerie déclare du granit brut dans les cales de L’Albatros. Or le tirant d’eau du cargo était trop léger de près de deux cents tonnes.',
  },
  accord_kern: {
    id: 'accord_kern',
    title: 'La signature du Dr Kern',
    image: MEDIA_ASSETS.journal,
    imageAlt: 'Cahier ouvert de 1979 montrant des mesures sous-marines et des lunettes.',
    stamp: 'Indice 03 · Archive 1979',
    summary:
      'En 1979, Henri Kern a paraphé un décret confidentiel autorisant l’enfouissement d’un dispositif d’écoute et des rejets industriels dans la fosse des Sept-Îles.',
  },
  cable_sectionne: {
    id: 'cable_sectionne',
    title: 'Sabotage depuis l’intérieur',
    image: MEDIA_ASSETS.tape,
    imageAlt: 'Pince isolée tachée de graisse noire près d’une boîte étanche.',
    stamp: 'Indice 04 · Preuve matérielle',
    summary:
      'Le câble d’alimentation du phare n’a pas été arraché par la houle : il porte deux coupes nettes réalisées au sec, côté îlot.',
  },
  frequence_448: {
    id: 'frequence_448',
    title: 'Transmission sur 448 kHz',
    image: MEDIA_ASSETS.radio,
    imageAlt: 'Poste radio maritime ancien affichant une onde verte sur oscilloscope.',
    stamp: 'Indice 05 · Interception radio',
    summary:
      'Quelqu’un émet toutes les trente minutes un bref signal chiffré vers une frégate stationnée hors des eaux côtières.',
  },
  cargaison_toxique: {
    id: 'cargaison_toxique',
    title: 'Les fûts de la fosse',
    image: MEDIA_ASSETS.vial,
    imageAlt: 'Fiole en verre contenant de l’eau irisée de résidus cuivrés.',
    stamp: 'Indice 06 · Prélèvement',
    summary:
      'L’Albatros transportait des conteneurs de résidus chimiques qu’une société écran devait saborder à la faveur d’un « naufrage malheureux ».',
  },
  cachette_tanguy: {
    id: 'cachette_tanguy',
    title: 'La galerie du sémaphore',
    image: MEDIA_ASSETS.keys,
    imageAlt: 'Clé en fer ancienne de la galerie souterraine sur pierre mouillée.',
    stamp: 'Indice 07 · Piste du gardien',
    summary:
      'Des traces de bottes fraîches et de l’huile chaude indiquent que Tanguy a fui sous terre avant l’arrivée de Nolan Varen.',
  },
  echo_profondeur: {
    id: 'echo_profondeur',
    title: 'L’anomalie de 1979',
    image: MEDIA_ASSETS.journal,
    imageAlt: 'Carte bathymétrique de la fosse et courbes acoustiques tracées à la main.',
    stamp: 'Indice 08 · Hydrophone',
    summary:
      'Le sous-sol de Kermor abrite un ancien transducteur basse fréquence relié directement à la fosse. L’activer diffuserait l’écho d’alerte jusqu’à Brest et Plymouth.',
  },
};

export const SCENES = {
  // ========================================================
  // ACTE I — LA JETÉE SOUS LA PLUIE
  // ========================================================
  quai_arrivee: {
    id: 'quai_arrivee',
    chapter: 'Acte I',
    location: 'Quai de Kermor',
    visual: 'harbor',
    mood: 'harbor',
    caption: 'Pluie oblique sur les dalles luisantes · Le faisceau au large reste mort',
    progress: 5,
    speaker: null,
    paragraphs: [
      'À votre descente du car postal, le port de Kermor sent la saumure, le mazout froid et le silence. À deux milles au large, la silhouette noire du phare se découpe à peine sur le ciel de plomb.',
      'Aucune lueur ne balaie la baie. Pourtant, le vent d’ouest pousse encore les débris de <em>L’Albatros</em> contre la digue. Un seul chalutier garde son hublot allumé près de la cale : <em>Le Cormoran</em>.',
      'Vous serrez dans votre poche la carte postale envoyée par Tanguy Morvan. La marée monte dans moins d’une heure, et les lumières de l’unique taverne du port tremblent derrière la buée.',
    ],
    hotspots: [
      {
        id: 'hs_bouee',
        label: 'Bouée échouée',
        x: 24,
        y: 66,
        title: 'Bouée de L’Albatros',
        image: MEDIA_ASSETS.vial,
        imageAlt: 'Eau sombre irisée de résidus près des débris côtiers.',
        evidenceId: { type: 'clue', id: 'cargaison_toxique' },
        text: 'Le numéro de coque a été barré au goudron noir. Une odeur âcre, presque métallique, s’accroche encore aux cordages détrempés.',
        effects: {
          addClues: ['cargaison_toxique'],
          log: 'Observation d’une bouée marquée d’une pellicule chimique sur la jetée.',
        },
      },
      {
        id: 'hs_panneau',
        label: 'Avis maritime',
        x: 74,
        y: 52,
        title: 'Tableau de la capitainerie',
        text: 'Un arrêté daté de la veille interdit toute approche du phare « pour maintenance urgente ». Le nom du technicien mandaté est biffé à la hâte.',
        effects: {
          log: 'Lecture de l’avis d’interdiction affiché sur la jetée.',
        },
      },
    ],
    choices: [
      {
        label: 'Descendre sur la cale parler à la patronne du Cormoran',
        next: 'quai_margot',
        effects: { timeDelta: 10, log: 'Approche de Margot Le Gall sur la cale du port.' },
      },
      {
        label: 'Pousser la porte de la taverne L’Ancre Noire pour écouter les marins',
        next: 'taverne_ancre',
        effects: { timeDelta: 15, log: 'Entrée dans la taverne L’Ancre Noire.' },
      },
      {
        label: 'Monter au dispensaire du Dr Henri Kern sur la falaise',
        next: 'dispensaire_kern',
        effects: { timeDelta: 15, log: 'Visite au dispensaire du Dr Kern.' },
      },
    ],
  },

  quai_margot: {
    id: 'quai_margot',
    chapter: 'Acte I',
    location: 'Cale du Cormoran',
    visual: 'harbor',
    mood: 'harbor',
    caption: 'La coque du Cormoran grince contre les pneus noirs',
    progress: 12,
    speaker: 'margot',
    paragraphs: [
      'Une femme en ciré vert foncé vérifie un nœud d’amarrage sous l’averse. Lorsqu’elle relève la tête, vous reconnaissez les traits fatigués de Margot Le Gall : la presse a montré sa photo deux jours plus tôt, au milieu des familles de l’équipage disparu.',
      '« Si vous êtes venue pour le journal parisien, vous perdez votre temps, lance-t-elle sans lâcher le bout. Ici, tout le monde répète la version de la capitainerie : une panne d’alternateur, un coup de vent, et mon frère qui aurait mal lu son compas. »',
      'Sa voix se brise à peine sur le dernier mot. « Yvon ne ratait pas Kermor les yeux fermés. »',
    ],
    choices: [
      {
        label: 'Lui montrer la carte postale de Tanguy Morvan',
        next: 'margot_montrer_carte',
        hint: 'Utilise la carte postale',
        effects: {
          trust: { margot: 15 },
          timeDelta: 10,
          log: 'Présentation de la carte postale de Tanguy à Margot.',
        },
      },
      {
        label: 'Lui demander ce qu’Yvon transportait vraiment',
        next: 'margot_dialogue_frere',
        effects: {
          trust: { margot: 8 },
          timeDelta: 10,
          log: 'Entretien avec Margot au sujet de son frère Yvon.',
        },
      },
      {
        label: 'La laisser souffler et passer d’abord par L’Ancre Noire',
        next: 'taverne_ancre',
        effects: { timeDelta: 10 },
      },
    ],
  },

  margot_dialogue_frere: {
    id: 'margot_dialogue_frere',
    chapter: 'Acte I',
    location: 'Cale du Cormoran',
    visual: 'harbor',
    mood: 'harbor',
    caption: 'Margot baisse la voix près du bastingage',
    progress: 16,
    speaker: 'margot',
    paragraphs: [
      'Elle jette un coup d’œil vers les volets clos de la capitainerie avant de s’approcher.',
      '« Sur le papier, ils transportaient du granit rose vers Rotterdam. Mais quand j’ai croisé <em>L’Albatros</em> à l’écluse dimanche, il flottait trop haut sur l’eau. On ne ment pas sur un tirant d’eau devant une patronne de pêche. »',
      'Elle fouille dans sa poche intérieure et sort un trousseau taché de sel. « Si vous comptez vraiment aller voir ce caillou cette nuit, je peux vous y déposer à la marée haute. Mais il me faudra une raison solide de risquer mon bateau. »',
    ],
    onEnter: {
      addClues: ['manifeste_faux'],
    },
    choices: [
      {
        label: 'Lui révéler la carte postale de Tanguy et partir avec elle',
        next: 'margot_montrer_carte',
        effects: { trust: { margot: 10 }, timeDelta: 5 },
      },
      {
        label: 'Aller vérifier le dossier du Dr Kern avant la traversée',
        next: 'dispensaire_kern',
        effects: { timeDelta: 15, log: 'Départ vers le dispensaire du Dr Kern.' },
      },
      {
        label: 'Embarquer immédiatement à bord du Cormoran',
        next: 'embarquement_cormoran',
        effects: { timeDelta: 15, log: 'Embarquement immédiat vers l’île de Kermor.' },
      },
    ],
  },

  margot_montrer_carte: {
    id: 'margot_montrer_carte',
    chapter: 'Acte I',
    location: 'Cale du Cormoran',
    visual: 'harbor',
    mood: 'harbor',
    caption: 'La lanterne du pont éclaire la signature du gardien',
    progress: 20,
    speaker: 'margot',
    paragraphs: [
      'Margot fixe l’écriture de Tanguy pendant une longue seconde. Ses épaules s’affaissent légèrement, comme si le doute venait enfin de céder la place à la colère.',
      '« Le vieux… il savait. Et la dernière ligne… “Demande à Margot où dort le câble.” » Elle vous rend la carte puis dépose une lourde clé de fer dans votre paume.',
      '« C’est le double de la galerie du sémaphore, sous la cour. Tanguy me l’avait confié l’hiver dernier au cas où la mer casserait la porte haute. On lève l’ancre quand vous voulez, Claire. »',
    ],
    onEnter: {
      addItems: ['cle_citerne'],
      addClues: ['cachette_tanguy'],
      setFlags: { margot_alliee: true },
    },
    choices: [
      {
        label: 'Profiter du répit pour passer au dispensaire du Dr Kern',
        next: 'dispensaire_kern',
        effects: { timeDelta: 15 },
      },
      {
        label: 'Faire un rapide détour par L’Ancre Noire',
        next: 'taverne_ancre',
        effects: { timeDelta: 10 },
      },
      {
        label: 'Lever l’ancre vers Kermor dès maintenant',
        next: 'embarquement_cormoran',
        effects: {
          trust: { margot: 8 },
          timeDelta: 15,
          log: 'Départ sur Le Cormoran vers le phare de Kermor.',
        },
      },
    ],
  },

  taverne_ancre: {
    id: 'taverne_ancre',
    chapter: 'Acte I',
    location: 'Taverne L’Ancre Noire',
    visual: 'tavern',
    mood: 'tavern',
    caption: 'Odeur de tabac brun, boiseries salies et poêle rougeoyant',
    progress: 14,
    speaker: null,
    paragraphs: [
      'Trois lampes à pétrole suspendues au plafond découpent des halos ambrés dans la fumée. Au comptoir, deux dockers parlent à voix basse devant leurs verres vides ; dans l’angle, un homme en imperméable gris griffonne des relevés dans un cahier noir.',
      'Dès que la porte retombe derrière vous, la conversation meurt. Seul le cliquetis de la vieille pendule marine emplit la salle.',
      'Au fond du comptoir repose un passe-partout en laiton oublié près d’un bon de livraison signé par la capitainerie.',
    ],
    hotspots: [
      {
        id: 'hs_horloge',
        label: 'Pendule arrêtée',
        x: 28,
        y: 38,
        title: 'Pendule du bar',
        text: 'Le cadran est bloqué à 02 h 14 — soit quarante minutes avant l’heure officielle du naufrage annoncée par les autorités.',
        effects: {
          addClues: ['manifeste_faux'],
          log: 'Découverte de l’incohérence horaire à L’Ancre Noire.',
        },
      },
      {
        id: 'hs_photo',
        label: 'Cadre jauni',
        x: 72,
        y: 44,
        title: 'Photo d’inauguration (1979)',
        text: 'On y reconnaît le Dr Henri Kern, plus jeune, posant devant une antenne immergée avec le directeur régional des Phares et Balises.',
        effects: {
          addClues: ['accord_kern'],
          log: 'Identification du Dr Kern sur une photo officielle de 1979.',
        },
      },
    ],
    choices: [
      {
        label: 'Interroger le patron sur le bon de livraison et le passe en laiton',
        next: 'taverne_capitaine',
        effects: { timeDelta: 10, log: 'Discussion tendue au comptoir de L’Ancre Noire.' },
      },
      {
        label: 'Vous asseoir près de l’homme à l’imperméable gris pour surprendre ses notes',
        next: 'taverne_ecoute_coin',
        effects: { timeDelta: 10, log: 'Observation discrète d’un agent dans la salle.' },
      },
      {
        label: 'Quitter la taverne pour retrouver Margot sur le quai',
        next: 'quai_margot',
        effects: { timeDelta: 10 },
      },
    ],
  },

  taverne_capitaine: {
    id: 'taverne_capitaine',
    chapter: 'Acte I',
    location: 'Taverne L’Ancre Noire',
    visual: 'tavern',
    mood: 'tavern',
    caption: 'Le patron essuie le comptoir sans lever les yeux',
    progress: 18,
    speaker: null,
    paragraphs: [
      'Vous posez un billet froissé à côté du verre et glissez tranquillement une question sur le technicien arrivé le matin du naufrage.',
      'Le patron pousse le passe en laiton sous votre manche d’un geste sec. « Il a payé en espèces pour qu’on ne retienne pas son nom. Mais il a laissé ça dans sa chambre au-dessus de la salle en filant vers l’hélicoptère. Je n’ai rien vu, vous entendez ? »',
      'Il ajoute à voix presque inaudible : « Et si vous montez chez le docteur Kern, demandez-lui pourquoi il garde encore ses vieux cahiers de la marine. »',
    ],
    onEnter: {
      addItems: ['passe_capitainerie'],
      setFlags: { connait_kern_passé: true },
    },
    choices: [
      {
        label: 'Suivre le conseil et monter chez le Dr Kern',
        next: 'dispensaire_kern',
        effects: { timeDelta: 15, log: 'Départ vers le dispensaire avec le passe en laiton.' },
      },
      {
        label: 'Rejoindre Margot sur la cale du Cormoran',
        next: 'quai_margot',
        effects: { timeDelta: 10 },
      },
      {
        label: 'Rejoindre directement la vedette pour traverser',
        next: 'embarquement_cormoran',
        effects: { timeDelta: 15 },
      },
    ],
  },

  taverne_ecoute_coin: {
    id: 'taverne_ecoute_coin',
    chapter: 'Acte I',
    location: 'Taverne L’Ancre Noire',
    visual: 'tavern',
    mood: 'tavern',
    caption: 'Un crépitement de stylo sur le papier humide',
    progress: 18,
    speaker: null,
    paragraphs: [
      'Vous commandez un café noir à deux tables de l’inconnu. Quand le vent claque la porte d’entrée, une feuille glisse de son buvard jusqu’à vos bottes.',
      'Avant qu’il ne se baisse, vous distinguez trois chiffres soulignés deux fois : <em>448 kHz — relève à 23 h 00 — Varen en poste</em>. L’homme relève les yeux, vous jauge froidement, puis referme son manteau et sort dans la nuit.',
      'Sous sa chaise, vous récupérez un passe en laiton qu’il n’a pas remarqué dans sa précipitation.',
    ],
    onEnter: {
      addClues: ['frequence_448'],
      addItems: ['passe_capitainerie'],
      trust: { nolan: -10 },
    },
    choices: [
      {
        label: 'Passer chez le Dr Kern avant que la marée ne tourne',
        next: 'dispensaire_kern',
        effects: { timeDelta: 15 },
      },
      {
        label: 'Courir retrouver Margot sur le quai',
        next: 'quai_margot',
        effects: { timeDelta: 10 },
      },
    ],
  },

  dispensaire_kern: {
    id: 'dispensaire_kern',
    chapter: 'Acte I',
    location: 'Dispensaire du Dr Kern',
    visual: 'clinic',
    mood: 'clinic',
    caption: 'Rayonnages d’ordonnances et vieilles cartes marines',
    progress: 24,
    speaker: 'kern',
    paragraphs: [
      'La maison du docteur surplombe la falaise d’ardoise. Une odeur de camphre et de papier ancien flotte entre les piles d’atlas maritimes. Henri Kern vous ouvre lui-même, les lunettes retenues par un cordon noir.',
      '« On ne frappe à ma porte à cette heure que pour une fièvre… ou pour un fantôme, dit-il doucement en vous désignant un fauteuil. Laquelle vous amène ? »',
      'Derrière lui, une armoire vitrée contient des carnets numérotés de 1976 à 1981. L’un d’eux manque manifestement à la rangée.',
    ],
    hotspots: [
      {
        id: 'hs_bathy',
        label: 'Carte marine',
        x: 32,
        y: 50,
        title: 'Relevé de la fosse des Sept-Îles',
        image: MEDIA_ASSETS.journal,
        imageAlt: 'Relevé bathymétrique de la fosse et courbes acoustiques.',
        evidenceId: { type: 'clue', id: 'echo_profondeur' },
        text: 'Un cercle rouge entoure une dépression profonde à trois milles de Kermor. Une note au crayon indique : « Profondeur 190 m — réverbération anormale. »',
        effects: {
          addClues: ['echo_profondeur'],
          log: 'Repérage de l’anomalie bathymétrique au dispensaire.',
        },
      },
      {
        id: 'hs_armoire',
        label: 'Armoire vitrée',
        x: 70,
        y: 46,
        title: 'Carnet 1979 posé en travers',
        image: MEDIA_ASSETS.journal,
        imageAlt: 'Cahier océanographique de 1979 ouvert.',
        evidenceId: { type: 'item', id: 'carnet_1979' },
        text: 'Sur la tranche, une étiquette jaunie : « Essais acoustiques — Sémaphore de Kermor ». La serrure est ouverte.',
        effects: {
          addItems: ['carnet_1979'],
          log: 'Récupération du journal acoustique de 1979 chez le Dr Kern.',
        },
      },
    ],
    choices: [
      {
        label: 'Le confronter directement sur son rôle dans les essais de 1979',
        next: 'kern_interrogatoire',
        effects: {
          trust: { kern: -8 },
          timeDelta: 12,
          log: 'Interrogatoire direct du Dr Kern.',
        },
      },
      {
        label: 'Lui parler calmement de la disparition de Tanguy et demander son aide',
        next: 'kern_alliance',
        effects: {
          trust: { kern: 18 },
          timeDelta: 12,
          log: 'Appel au sens moral du Dr Henri Kern.',
        },
      },
      {
        label: 'Prendre congé et filer vers Le Cormoran',
        next: 'embarquement_cormoran',
        effects: { timeDelta: 15 },
      },
    ],
  },

  kern_interrogatoire: {
    id: 'kern_interrogatoire',
    chapter: 'Acte I',
    location: 'Dispensaire du Dr Kern',
    visual: 'clinic',
    mood: 'clinic',
    caption: 'La flamme de la lampe grésille entre vous',
    progress: 28,
    speaker: 'kern',
    paragraphs: [
      'Son regard se fige derrière ses verres. Un instant, vous croyez qu’il va vous mettre dehors.',
      '« Je n’ai signé qu’une étude d’acoustique côtière, Claire. J’avais besoin de crédits pour le laboratoire. Je n’ai jamais su qu’ils se serviraient ensuite de la fosse pour y effacer leurs fûts… pas avant que Tanguy vienne me montrer ce qu’il avait repêché au pied des récifs. »',
      'Il tire un cahier de son bureau et le laisse glisser vers vous. « Si vous avez un moyen de prouver ce qui s’est passé là-bas, prenez-le. Sinon, personne ne nous croira. »',
    ],
    onEnter: {
      addClues: ['accord_kern', 'cargaison_toxique'],
      addItems: ['carnet_1979'],
    },
    choices: [
      {
        label: 'Rejoindre Margot sur la cale pour traverser',
        next: 'quai_margot',
        condition: { notFlag: 'margot_alliee' },
        effects: { timeDelta: 10 },
      },
      {
        label: 'Monter directement à bord du Cormoran vers Kermor',
        next: 'embarquement_cormoran',
        effects: { timeDelta: 15, log: 'Départ vers l’îlot avec les révélations de Kern.' },
      },
    ],
  },

  kern_alliance: {
    id: 'kern_alliance',
    chapter: 'Acte I',
    location: 'Dispensaire du Dr Kern',
    visual: 'clinic',
    mood: 'clinic',
    caption: 'Kern referme les volets sur le port sombre',
    progress: 28,
    speaker: 'kern',
    paragraphs: [
      'Le docteur soupire longuement et se masse l’arête du nez. « Tanguy est un vieil ami. S’il s’est caché, il a emprunté la galerie creusée sous l’ancien sémaphore en 1979. J’avais supervisé l’installation d’un hydrophone géant dans la roche. »',
      'Il place entre vos mains un cahier relié de toile grise. « Gardez ceci. Et si vous trouvez la plaque d’azimut dans les archives du sous-sol, vous pourrez faire résonner ce puits jusqu’au continent… aucune radio militaire ne peut brouiller une onde sismique dans l’eau. »',
      'Pour la première fois de la soirée, il semble soulagé de ne plus porter ce secret seul.',
    ],
    onEnter: {
      addItems: ['carnet_1979'],
      addClues: ['accord_kern', 'echo_profondeur'],
      setFlags: { kern_allie: true },
    },
    choices: [
      {
        label: 'Gagner la cale et embarquer sur Le Cormoran',
        next: 'embarquement_cormoran',
        effects: { timeDelta: 15, log: 'Embarquement vers Kermor avec le journal de 1979.' },
      },
    ],
  },

  // ========================================================
  // ACTE II — LA TRAVERSÉE & L'ÎLOT DE KERMOR
  // ========================================================
  embarquement_cormoran: {
    id: 'embarquement_cormoran',
    chapter: 'Acte II',
    location: 'À bord du Cormoran',
    visual: 'boat',
    mood: 'boat',
    caption: 'La proue fend une houle noire · 2 milles de la côte',
    progress: 35,
    speaker: 'margot',
    paragraphs: [
      'Le moteur diesel ronronne sourdement sous vos pieds tandis que les dernières lumières du village disparaissent derrière le rideau de pluie. La lanterne de proue découpe des gerbes d’écume blanche.',
      'Margot tient la barre d’une seule main, le regard rivé sur le sondeur. « Écoute, souffle-t-elle au-dessus du vent. Mon frère m’avait parlé d’un technicien nerveux arrivé par hélicoptère. Il s’appelle Nolan Varen. Je vais rester à l’ancre derrière la pointe sud, feux éteints. »',
      'Soudain, la silhouette massive du phare jaillit de la brume. La tour de granit est muette — seule une mince fenêtre bleutée brille à mi-hauteur, dans la salle radio.',
    ],
    onEnter: {
      timeDelta: 20,
    },
    choices: [
      {
        label: 'Accoster discrètement sur la cale en pierre de Kermor',
        next: 'cale_kermor',
        effects: { log: 'Débarquement nocturne sur l’île de Kermor.' },
      },
    ],
  },

  cale_kermor: {
    id: 'cale_kermor',
    chapter: 'Acte II',
    location: 'Cale de Kermor',
    visual: 'courtyard',
    mood: 'courtyard',
    caption: 'Vagues courtes contre la pierre mouillée · Lumière bleue en haut',
    progress: 40,
    speaker: null,
    paragraphs: [
      'Vos semelles dérapent sur les algues vertes. La mer gifle le môle en rythme régulier. Un sentier pavé grimpe vers la cour du phare, flanqué sur la gauche d’un appentis en tôle abritant le groupe électrogène.',
      'Le câble noir censé alimenter la lanterne court le long du mur, à demi recouvert par la pluie. Même dans la pénombre, quelque chose cloche : il n’y a aucune trace d’impact de rocher.',
      'À l’étage, l’ombre d’un homme passe brièvement devant la fenêtre bleutée.',
    ],
    hotspots: [
      {
        id: 'hs_cable',
        label: 'Câble principal',
        x: 34,
        y: 64,
        title: 'Gaine sectionnée proprement',
        image: MEDIA_ASSETS.tape,
        imageAlt: 'Pince coupante tachée de graisse noire près d’un boîtier étanche.',
        evidenceId: { type: 'clue', id: 'cable_sectionne' },
        text: 'Le cuivre est coupé en biseau net, à la pince lourde. Ce sabotage a été commis au sec, depuis l’île, et non par la tempête.',
        effects: {
          addClues: ['cable_sectionne'],
          log: 'Preuve matérielle : le câble du phare a été sectionné volontairement.',
        },
      },
      {
        id: 'hs_futs',
        label: 'Fûts échoués',
        x: 68,
        y: 62,
        title: 'Bidon éventré dans les rochers',
        image: MEDIA_ASSETS.vial,
        imageAlt: 'Fiole en verre contenant de l’eau irisée.',
        evidenceId: { type: 'item', id: 'fiole_echantillon' },
        text: 'Un mince film irisé s’écoule d’un cylindre dépourvu d’étiquette commerciale. Vous remplissez une petite fiole de verre.',
        effects: {
          addItems: ['fiole_echantillon'],
          addClues: ['cargaison_toxique'],
          log: 'Prélèvement d’une fiole d’eau irisée sur les récifs.',
        },
      },
    ],
    choices: [
      {
        label: 'Inspecter d’abord l’appentis du générateur',
        next: 'appentis_generateur',
        effects: { timeDelta: 10, log: 'Fouille de l’appentis du générateur.' },
      },
      {
        label: 'Monter directement dans la cour vers la porte du phare',
        next: 'cour_phare',
        effects: { timeDelta: 8, log: 'Approche de l’entrée principale du phare.' },
      },
    ],
  },

  appentis_generateur: {
    id: 'appentis_generateur',
    chapter: 'Acte II',
    location: 'Appentis du générateur',
    visual: 'interior',
    mood: 'interior',
    caption: 'Odeur de graisse chaude et ronflement sourd du moteur auxiliaire',
    progress: 45,
    speaker: null,
    paragraphs: [
      'Grâce au passe ou à la poignée forcée par le vent, vous glissez à l’intérieur de la remise. Le moteur auxiliaire tourne au ralenti — assez pour alimenter la salle radio, pas la grande lanterne.',
      'Sur l’établi métallique repose une pince coupante encore maculée de gaine noire. Sur le manche est gravé le code <em>PV-7</em>.',
      'Avant que vous ayez eu le temps de refermer la porte, un faisceau de lampe torche balaye le seuil.',
    ],
    onEnter: {
      addItems: ['pince_coupe'],
      addClues: ['cable_sectionne'],
    },
    choices: [
      {
        label: 'Cacher la pince et sortir affronter le porteur de la lampe',
        next: 'rencontre_nolan',
        effects: { timeDelta: 5, log: 'Découverte de la pince PV-7 avant la rencontre avec Nolan.' },
      },
    ],
  },

  cour_phare: {
    id: 'cour_phare',
    chapter: 'Acte II',
    location: 'Cour du phare',
    visual: 'courtyard',
    mood: 'courtyard',
    caption: 'La tour blanche se dresse à pic dans le noir',
    progress: 45,
    speaker: null,
    paragraphs: [
      'Le gravier crisse sous vos pas malgré vos précautions. Près du puits de la citerne, une caisse de matériel gris portant l’inscription <em>PV-7</em> attend d’être rentrée.',
      'La lourde porte de chêne du phare s’ouvre brusquement avant que vous ne touchiez la poignée. Un homme jeune, parka sombre et écouteur sur l’oreille gauche, vous barre le passage.',
    ],
    choices: [
      {
        label: 'Rester ferme devant lui et engager la conversation',
        next: 'rencontre_nolan',
        effects: { timeDelta: 5 },
      },
    ],
  },

  rencontre_nolan: {
    id: 'rencontre_nolan',
    chapter: 'Acte II',
    location: 'Seuil de la tour',
    visual: 'courtyard',
    mood: 'courtyard',
    caption: 'Deux faisceaux de lumière se croisent sous l’averse',
    progress: 50,
    speaker: 'nolan',
    paragraphs: [
      '« Cette zone est fermée par arrêté préfectoral, déclare Nolan Varen d’une voix polie mais tendue. Comment êtes-vous passée sans que la vigie ne signale d’embarcation ? »',
      'Sa main reste glissée près de la poche droite de sa parka. En scrutant l’ombre derrière son épaule, vous voyez le couloir mener vers la cuisine du gardien et l’escalier en colimaçon.',
      '« Je m’occupe simplement de rétablir l’optique avant l’aube. Le mieux pour vous, Madame Moreau, c’est de remonter dans votre bateau pendant que la mer reste praticable. »',
    ],
    choices: [
      {
        label: 'Lui jeter au visage le câble coupé et le code PV-7',
        next: 'nolan_confronter',
        condition: { clue: 'cable_sectionne' },
        hint: 'Indice : câble sectionné',
        effects: {
          trust: { nolan: -18 },
          timeDelta: 8,
          log: 'Confrontation directe avec Nolan Varen sur le sabotage.',
        },
      },
      {
        label: 'Prétendre être venue constater officiellement l’avarie pour votre article',
        next: 'nolan_ruse',
        effects: {
          trust: { nolan: 8 },
          timeDelta: 8,
          log: 'Approche prudente pour endormir la méfiance de Nolan.',
        },
      },
      {
        label: 'Suggérer qu’un arrangement discret vous intéresse autant que lui',
        next: 'nolan_compromis',
        effects: {
          trust: { nolan: 18 },
          setFlags: { nolan_pacte: true },
          timeDelta: 8,
          log: 'Ouverture d’une négociation tendue avec Nolan Varen.',
        },
      },
    ],
  },

  nolan_confronter: {
    id: 'nolan_confronter',
    chapter: 'Acte II',
    location: 'Seuil de la tour',
    visual: 'courtyard',
    mood: 'storm',
    caption: 'La pluie redouble entre vous et le technicien',
    progress: 55,
    speaker: 'nolan',
    paragraphs: [
      'Un pli dur barre son front. « Vous fouillez bien vite pour une journaliste. »',
      'Sa radio portable crache soudain deux bips secs. Il détourne le regard une fraction de seconde — juste assez pour que vous constatiez que la lourde porte n’est pas verrouillée. Vous l’écartez d’un geste décidé et pénétrez dans le vestibule pendant qu’il tente de rappeler son contact.',
      '« Restez où vous êtes ! lance-t-il en vous suivant à distance. Si vous touchez à la salle radio, vous ne quitterez pas cet îlot avant le lever du jour. »',
    ],
    onEnter: {
      setFlags: { nolan_hostile: true },
    },
    choices: [
      {
        label: 'Bifurquer vers la cuisine du gardien avant qu’il n’atteigne le palier',
        next: 'cuisine_gardien',
        effects: { timeDelta: 6 },
      },
      {
        label: 'Grimper immédiatement vers le poste radio au premier étage',
        next: 'poste_radio',
        effects: { timeDelta: 6 },
      },
    ],
  },

  nolan_ruse: {
    id: 'nolan_ruse',
    chapter: 'Acte II',
    location: 'Vestibule du phare',
    visual: 'interior',
    mood: 'interior',
    caption: 'Nolan verrouille le lourd loquet derrière vous',
    progress: 55,
    speaker: 'nolan',
    paragraphs: [
      'Il hésite, puis s’efface à demi. « Très bien. Dix minutes à l’abri, histoire de vous sécher et de prendre ma version officielle. Ensuite vous partez. »',
      'Tandis qu’il raccroche son ciré près de l’entrée, son téléphone interne se met à cliqueter. « Excusez-moi, un contrôle de routine. Ne quittez pas la pièce. » Il disparaît un instant vers la salle du groupe.',
      'Le silence de la tour vous laisse un court créneau pour explorer.',
    ],
    choices: [
      {
        label: 'Fouiller la cuisine du gardien et le plancher',
        next: 'cuisine_gardien',
        effects: { timeDelta: 8, log: 'Fouille rapide de la cuisine pendant l’absence de Nolan.' },
      },
      {
        label: 'Monter sans bruit au poste radio',
        next: 'poste_radio',
        effects: { timeDelta: 8, log: 'Infiltration discrète dans la salle radio.' },
      },
    ],
  },

  nolan_compromis: {
    id: 'nolan_compromis',
    chapter: 'Acte II',
    location: 'Vestibule du phare',
    visual: 'interior',
    mood: 'interior',
    caption: 'Nolan vous observe avec un soulagement froid',
    progress: 55,
    speaker: 'nolan',
    paragraphs: [
      'Son épaule se détend d’un centimètre. « Vous êtes plus lucide que le vieux Morvan, admet-il à mi-voix. Personne ne veut d’un scandale sur la côte. Si l’affaire éclate, le port ferme, les pêcheurs coulent, et la préfecture enterrera tout de toute façon. »',
      'Il vous laisse monter au sec : « La cargaison sera récupérée par un remorqueur privé avant demain midi. Aidez-nous à garder la lumière éteinte une nuit de plus, et tout le monde rentre vivant. »',
      'Vous gardez vos pensées pour vous. L’accès à la tour est désormais ouvert.',
    ],
    choices: [
      {
        label: 'Accepter d’attendre dans la cuisine — pour mieux la fouiller',
        next: 'cuisine_gardien',
        effects: { timeDelta: 8 },
      },
      {
        label: 'Demander à voir le poste radio sous prétexte de suivre le remorqueur',
        next: 'poste_radio',
        effects: { timeDelta: 8 },
      },
    ],
  },

  // ========================================================
  // ACTE III — LES ENTRAILLES DU PHARE
  // ========================================================
  cuisine_gardien: {
    id: 'cuisine_gardien',
    chapter: 'Acte III',
    location: 'Cuisine du gardien',
    visual: 'interior',
    mood: 'interior',
    caption: 'Une table cirée, un bol renversé et le tic-tac d’un baromètre',
    progress: 62,
    speaker: null,
    paragraphs: [
      'Le désordre est récent : deux chaises renversées, un manteau abandonné sur le dossier du banc, et une assiette encore collante sur le zinc. Tanguy est parti en courant.',
      'Contre la plinthe, une fine raie de courants d’air trahit la bordure d’une trappe recouverte d’un tapis de chanvre.',
      'Sur le crochet près du poêle pend la petite clé de cuivre de la lentille de Fresnel — personne n’a pensé à la cacher.',
    ],
    onEnter: {
      addItems: ['cle_lanterne'],
    },
    hotspots: [
      {
        id: 'hs_tasse',
        label: 'Tasse de café',
        x: 34,
        y: 62,
        title: 'Faïence encore tiède',
        text: 'Le fond du mug n’est pas froid : Tanguy se trouve encore quelque part dans l’îlot, et il est probablement passé ici avant l’arrivée de la marée.',
        effects: {
          addClues: ['cachette_tanguy'],
          log: 'Confirmation que Tanguy est toujours caché sur Kermor.',
        },
      },
      {
        id: 'hs_trappe',
        label: 'Tapis de chanvre',
        x: 68,
        y: 72,
        title: 'Trappe de la galerie maritime',
        text: 'Des traces de bottes humides mènent droit vers la trappe en fer menant au sous-sol du vieux sémaphore.',
        effects: {
          addClues: ['cachette_tanguy'],
          log: 'Découverte de la trappe vers la galerie souterraine.',
        },
      },
    ],
    choices: [
      {
        label: 'Soulever la trappe et descendre dans la galerie souterraine',
        next: 'galerie_souterraine',
        condition: { item: 'cle_citerne' },
        hint: 'Requiert la clé de la galerie',
        effects: { timeDelta: 10, log: 'Descente dans la galerie souterraine du sémaphore.' },
      },
      {
        label: 'Forcer le cadenas de la trappe avec le passe en laiton',
        next: 'galerie_souterraine',
        condition: { item: 'passe_capitainerie', missingItem: 'cle_citerne' },
        hint: 'Utilise le passe en laiton',
        effects: { timeDelta: 12, log: 'Ouverture de la trappe avec le passe en laiton.' },
      },
      {
        label: 'Monter au premier étage fouiller le poste radio',
        next: 'poste_radio',
        effects: { timeDelta: 8, log: 'Montée vers la salle radio.' },
      },
      {
        label: 'Ignorer les détours et gravir l’escalier en spirale vers la lanterne',
        next: 'escalier_spirale',
        effects: { timeDelta: 10, log: 'Ascension directe vers la chambre de veille.' },
      },
    ],
  },

  poste_radio: {
    id: 'poste_radio',
    chapter: 'Acte III',
    location: 'Salle radio',
    visual: 'radio',
    mood: 'radio',
    backdropImage: MEDIA_ASSETS.radio,
    interactive: 'radio_tuner',
    caption: 'L’oscilloscope trace une onde verte régulière sur la paroi',
    progress: 65,
    speaker: null,
    paragraphs: [
      'Deux émetteurs militaires occupent la table d’acajou. Le cadran principal cherche une fréquence étrangère au réseau des Phares et Balises — quelque part entre 410 et 490 kHz.',
      'Toutes les quelques secondes, une brève impulsion sonore fait vibrer la vitre du casque. Un carnet de code ouvert mentionne un navire en attente à quatre milles au large — prêt à effacer les débris de <em>L’Albatros</em> dès le signal « Mer d’huile ».',
      'Utilisez l’accordeur ci-dessus pour caler la fréquence sur <strong>448 kHz</strong> et capter l’émission en clair, ou fouillez le tiroir entrouvert.',
    ],
    hotspots: [
      {
        id: 'hs_oscillo',
        label: 'Oscilloscope',
        x: 28,
        y: 44,
        title: 'Impulsion cryptée 448 kHz',
        image: MEDIA_ASSETS.radio,
        imageAlt: 'Oscilloscope analogique marin affichant une onde verte.',
        evidenceId: { type: 'clue', id: 'frequence_448' },
        text: 'Le message boucle en continu : confirmation de la panne optique et ordre d’attente pour la récupération des fûts à 00 h 15.',
        effects: {
          addClues: ['frequence_448'],
          log: 'Interception du signal chiffré sur 448 kHz.',
        },
      },
      {
        id: 'hs_tiroir',
        label: 'Tiroir ouvert',
        x: 74,
        y: 64,
        title: 'Clé oubliée',
        image: MEDIA_ASSETS.keys,
        imageAlt: 'Clé en fer ancienne étiquetée Sémaphore.',
        evidenceId: { type: 'item', id: 'cle_citerne' },
        text: 'Un double étiqueté « Sémaphore / Citerne » repose sous un paquet de cigarettes humide.',
        effects: {
          addItems: ['cle_citerne'],
          log: 'Récupération de la clé de la galerie dans le tiroir radio.',
        },
      },
    ],
    choices: [
      {
        label: 'Relever les coordonnées et dériver le signal vers la fréquence publique',
        next: 'radio_decodage',
        effects: {
          timeDelta: 10,
          log: 'Tentative de décodage et de dérivation de la radio.',
        },
      },
      {
        label: 'Descendre chercher la galerie souterraine sous la cuisine',
        next: 'galerie_souterraine',
        condition: { item: 'cle_citerne' },
        hint: 'Requiert la clé de la galerie',
        effects: { timeDelta: 10 },
      },
      {
        label: 'Poursuivre l’ascension par l’escalier en spirale',
        next: 'escalier_spirale',
        effects: { timeDelta: 10 },
      },
    ],
  },

  radio_decodage: {
    id: 'radio_decodage',
    chapter: 'Acte III',
    location: 'Salle radio',
    visual: 'radio',
    mood: 'radio',
    backdropImage: MEDIA_ASSETS.radio,
    caption: 'Grésillements statiques et morse haché dans le casque',
    progress: 70,
    speaker: null,
    paragraphs: [
      'Vous tournez lentement le vernier en cuivre. La voix métallique du remorqueur perce enfin le souffle blanc : <em>« Ici Valmy. Confirmons position à trois milles. Dès que Varen aura brûlé les bandes du vieux gardien, on entre dans la passe. »</em>',
      'Le sang vous bat aux tempes : les bandes originales de la nuit du naufrage existent encore, et Tanguy doit les avoir sur lui. La voix conclut : <em>« Et vérifiez que la lanterne reste noire jusqu’au lever du jour. »</em>',
      'Des pas précipités résonnent deux étages plus bas. Vous avez juste le temps de quitter la salle.',
    ],
    onEnter: {
      addClues: ['frequence_448', 'cargaison_toxique'],
      setFlags: { radio_interceptee: true },
    },
    choices: [
      {
        label: 'Plonger vers la galerie souterraine pour sauver Tanguy avant Nolan',
        next: 'galerie_souterraine',
        condition: { item: 'cle_citerne' },
        hint: 'Requiert la clé de la galerie',
        effects: { timeDelta: 8, log: 'Course vers le refuge de Tanguy.' },
      },
      {
        label: 'Monter directement à la chambre de veille couper la route à Nolan',
        next: 'escalier_spirale',
        effects: { timeDelta: 8 },
      },
    ],
  },

  galerie_souterraine: {
    id: 'galerie_souterraine',
    chapter: 'Acte III',
    location: 'Galerie du sémaphore',
    visual: 'bunker',
    mood: 'bunker',
    caption: 'Eau suintant sur la voûte de béton · Écho sourd de la fosse',
    progress: 74,
    speaker: null,
    paragraphs: [
      'Le boyau descend en pente raide sous la cour du phare. À chaque pas, le grondement des vagues semble naître sous vos pieds plutôt que devant vous. Des câbles blindés gainés de plomb courent le long de la paroi — vestiges d’une installation bien plus ancienne que la panne de cette semaine.',
      'Une lueur tremblante d’huile lampante découpe l’angle du tunnel. Quelqu’un respire lourdement derrière la porte entrouverte de l’ancien réduit d’écoute.',
    ],
    choices: [
      {
        label: 'Appeler doucement Tanguy Morvan par son prénom',
        next: 'retrouvailles_tanguy',
        effects: { timeDelta: 8, log: 'Rencontre avec Tanguy dans la galerie souterraine.' },
      },
    ],
  },

  retrouvailles_tanguy: {
    id: 'retrouvailles_tanguy',
    chapter: 'Acte III',
    location: 'Réduit du sémaphore',
    visual: 'bunker',
    mood: 'bunker',
    caption: 'La lampe-tempête éclaire le visage creusé du gardien',
    progress: 80,
    speaker: 'tanguy',
    paragraphs: [
      'Le vieux gardien est assis sur une caisse d’étoupe, un pansement maladroit autour du poignet gauche. En reconnaissant votre voix, il laisse retomber la clé à molette qu’il tenait prête à frapper.',
      '« Bon Dieu, Claire… tu as donc eu la carte. » Il se redresse en grimaçant et sort de son ciré une bobine magnétique scellée dans une boîte étanche.',
      '« J’ai tout enregistré la nuit du naufrage : le cargo qui demande pourquoi la lanterne s’est éteinte, et la voix qui lui ordonne de couper son transpondeur avant de larguer les fûts. Mais j’ai dû me terrer ici quand Varen est arrivé avec ses outils. »',
    ],
    onEnter: {
      addItems: ['bobine_magnetique'],
      setFlags: { tanguy_sauve: true },
      trust: { tanguy: 25 },
    },
    choices: [
      {
        label: 'Examiner la salle des archives acoustiques derrière la cloison',
        next: 'archives_1979',
        condition: { item: 'carnet_1979' },
        hint: 'Requiert le journal de 1979',
        effects: { timeDelta: 10, log: 'Inspection du puits hydrophone de 1979.' },
      },
      {
        label: 'Conduire Tanguy jusqu’à l’abri puis monter rallumer la lanterne',
        next: 'escalier_spirale',
        effects: { timeDelta: 10, log: 'Montée finale avec la bobine magnétique.' },
      },
    ],
  },

  archives_1979: {
    id: 'archives_1979',
    chapter: 'Acte III',
    location: 'Puits acoustique (1979)',
    visual: 'bunker',
    mood: 'bunker',
    caption: 'Un cylindre de bronze s’enfonce verticalement dans le granit',
    progress: 84,
    speaker: 'tanguy',
    paragraphs: [
      'Guidé par le cahier du docteur Kern, vous ouvrez la porte rouillée au fond du réduit. Sous vos yeux s’ouvre un puits d’eau noire traversé par un transducteur de la taille d’une barque.',
      '« En 79, Kern disait que cet engin écoutait le courant de la Manche, murmure Tanguy. Mais sur le panneau d’acier, regarde la plaque : il peut aussi <em>émettre</em> à 18,4 hertz. Une fréquence qui fait vibrer toutes les bouées sismiques de la côte bretonne jusqu’en Angleterre. »',
      'Vous dévissez la plaque gravée des coordonnées et la glissez dans votre sac. Si la radio est coupée, la mer elle-même portera l’alerte.',
    ],
    onEnter: {
      addItems: ['coordonnees_semaphore'],
      addClues: ['echo_profondeur'],
      setFlags: { puits_decouvert: true },
    },
    choices: [
      {
        label: 'Remonter à l’escalier en spirale avant que la tempête n’atteigne son pic',
        next: 'escalier_spirale',
        effects: { timeDelta: 8, log: 'Préparation de l’ascension finale avec les coordonnées du puits.' },
      },
    ],
  },

  escalier_spirale: {
    id: 'escalier_spirale',
    chapter: 'Acte III',
    location: 'Escalier en spirale',
    visual: 'stairs',
    mood: 'stairs',
    caption: 'Cent quatre-vingts marches de pierre glacée',
    progress: 88,
    speaker: null,
    paragraphs: [
      'Le vent siffle à travers les meurtrières étroites comme un orgue de cathédrale. À chaque palier, le tambour de pluie s’amplifie contre le dôme de verre au-dessus de vos têtes.',
      'Vos mains s’accrochent à la rampe froide. Dans votre sac pèsent les fragments d’une vérité que personne ne voulait voir remonter à la surface.',
      'Au sommet, une dernière porte de fer s’ouvre sur la chambre de veille. Quelqu’un vous y attend déjà.',
    ],
    choices: [
      {
        label: 'Ouvrir la porte de la chambre de veille',
        next: 'chambre_veille',
        effects: { timeDelta: 8 },
      },
    ],
  },

  // ========================================================
  // ACTE IV — LA LANTERNE & LES 5 FINS
  // ========================================================
  chambre_veille: {
    id: 'chambre_veille',
    chapter: 'Acte IV',
    location: 'Chambre de veille',
    visual: 'lantern',
    mood: 'lantern',
    caption: 'Les lentilles de Fresnel reflètent les éclairs lointains',
    progress: 94,
    speaker: 'nolan',
    paragraphs: [
      'L’immense couronne de verre est immobile au centre de la pièce circulaire. Derrière les vitres fouettées par les embruns, la mer ressemble à de l’encre bouillonnante. Un cargo — ou peut-être un navire de pêche — clignote faiblement à l’ouest.',
      'Nolan Varen se tient devant le tableau électrique, la main posée sur le disjoncteur principal. Son imperméable est détrempé, ses traits tirés.',
      '« Fini de jouer, Claire. Le <em>Valmy</em> approche de la passe. Si la lumière revient maintenant, ils feront demi-tour et les gardes-côtes trouveront tout — les fûts, le câble, les dossiers de 1979. Mais si on laisse l’éclipse durer deux heures… personne ne prouve rien. »',
    ],
    choices: [
      {
        label: 'Avancer face à lui et jouer votre dernière carte',
        next: 'confrontation_lanterne',
        effects: { timeDelta: 5 },
      },
    ],
  },

  confrontation_lanterne: {
    id: 'confrontation_lanterne',
    chapter: 'Acte IV',
    location: 'Sommet du phare de Kermor',
    visual: 'lantern',
    mood: 'storm',
    caption: 'Le sort de Kermor se joue dans la lumière ou dans le noir',
    progress: 97,
    speaker: 'nolan',
    paragraphs: [
      'La foudre illumine brièvement le profil de Nolan — puis la pièce retombe dans le bleu glacé de la tempête. En contrebas, le klaxon lointain d’un navire déchire le silence : un autre équipage s’avance à l’aveugle vers les récifs.',
      'La main de Nolan tremble sur le levier. Quelle vérité choisissez-vous d’offrir à la nuit ?',
    ],
    choices: [
      {
        label: 'Rallumer l’optique de Fresnel et confier les preuves à Margot et Tanguy',
        ending: 'lumiere_rallumee',
        condition: { flagsAll: ['tanguy_sauve'], item: 'cle_lanterne' },
        hint: 'Tanguy sauvé + Clé de Fresnel',
      },
      {
        label: 'Activer le transducteur souterrain sur 18,4 Hz pour alerter toute la côte',
        ending: 'echo_profondeurs',
        condition: { itemsAll: ['carnet_1979', 'coordonnees_semaphore'] },
        hint: 'Fin secrète · Journal 1979 + Plaque',
      },
      {
        label: 'Négocier un pacte : maquiller le rapport en échange du repêchage discret des fûts',
        ending: 'pacte_brouillard',
        condition: { cluesAny: ['accord_kern', 'manifeste_faux', 'cable_sectionne'] },
        hint: 'Compromis gris',
      },
      {
        label: 'Forcer la bande maritime internationale sur la radio de secours avant qu’il ne coupe',
        ending: 'frequence_fantome',
        hint: 'Transmission solitaire',
      },
      {
        label: 'Céder à Nolan et reculer devant le disjoncteur dans le noir',
        ending: 'silence_kermor',
        hint: 'Abandonner la lutte',
      },
    ],
  },
};

export const ENDINGS = {
  lumiere_rallumee: {
    id: 'lumiere_rallumee',
    number: 1,
    total: 5,
    tag: 'Vérité révélée',
    title: 'La Lumière Rallumée',
    subtitle: 'Fin idéale — Le phare, les preuves et le gardien sont sauvés',
    tone: 'hopeful',
    visual: 'dawn',
    mood: 'dawn',
    epilogue: [
      'Vous insérez la clé de cuivre avant que Nolan n’ait le temps de verrouiller le tableau. Un déclic métallique parcourt la colonne de pierre, puis un soleil blanc explose à travers les prismes de Fresnel. En une seconde, la baie entière respire à nouveau.',
      'Dehors, la corne du cargo salue la lueur retrouvée en virant brutalement vers le large. Quelques minutes plus tard, Margot amarre <em>Le Cormoran</em> au pied de la cale et recueille Tanguy Morvan ainsi que la bobine magnétique intacte.',
      'À l’aube, les vedettes de la gendarmerie maritime escortent le <em>Valmy</em> vers Brest. Votre article paraît quarante-huit heures plus tard en première page — mais pour vous, l’image qui reste est celle d’Yvon et de tous les marins qui ne se perdront plus jamais devant Kermor.',
    ],
  },
  pacte_brouillard: {
    id: 'pacte_brouillard',
    number: 2,
    total: 5,
    tag: 'Compromis amer',
    title: 'Le Pacte du Brouillard',
    subtitle: 'La catastrophe est évitée, mais la vérité reste sous les eaux',
    tone: 'mystery',
    visual: 'harbor',
    mood: 'harbor',
    epilogue: [
      'Face aux preuves accumulées, Nolan finit par lâcher le levier. Vous exigez deux conditions immédiates : rallumer une balise de secours pour guider les navires égarés, et consigner par écrit l’emplacement exact de chaque fût échoué.',
      'Au matin, la version officielle parle toujours d’un « incident météorologique exceptionnel ». Pourtant, durant toute la semaine suivante, des plongeurs anonymes remontent dans l’ombre les conteneurs toxiques de la fosse des Sept-Îles.',
      'Le port survit, mais Margot vous croise désormais sur le quai sans sourire. Vous avez évité le pire — en acceptant que le silence demeure maître d’une partie de la vérité.',
    ],
  },
  frequence_fantome: {
    id: 'frequence_fantome',
    number: 3,
    total: 5,
    tag: 'Sacrifice solitaire',
    title: 'La Fréquence Fantôme',
    subtitle: 'Votre voix traverse la tempête sur la bande internationale',
    tone: 'hopeful',
    visual: 'radio',
    mood: 'radio',
    epilogue: [
      'Tandis que Nolan tente de bloquer la porte de la lanterne, vous basculez le commutateur de la radio de secours sur la fréquence internationale de détresse. Le vent couvre presque votre voix, mais vous dictez les coordonnées, le nom du cargo et le code PV-7.',
      'Les phares de secours s’allument trop tard pour empêcher Nolan de couper les fils et de s’enfuir par la vedette de la marine. Seule au sommet de la tour noire, vous voyez pourtant à l’horizon les feux rouges d’un patrouilleur changer brusquement de cap.',
      'Trois jours après, l’enregistrement de votre appel est diffusé à la radio nationale. Votre carnet est resté trempe sur la table de veille, mais le secret de Kermor ne survivra pas à l’hiver.',
    ],
  },
  echo_profondeurs: {
    id: 'echo_profondeurs',
    number: 4,
    total: 5,
    tag: 'Fin secrète',
    title: 'L’Écho des Profondeurs',
    subtitle: 'Le puits acoustique de 1979 brise le silence jusqu’au continent',
    tone: 'mystery',
    visual: 'bunker',
    mood: 'dawn',
    epilogue: [
      'Vous ignorez le disjoncteur de Nolan et enclenchez le code gravé sur la plaque du sémaphore : <strong>312° · 18,4 Hz</strong>. Pendant trois secondes, rien ne semble bouger. Puis un frisson grave traverse le granit de la tour, comme le souffle d’une bête endormie sous la mer.',
      'Dès l’aube, toutes les stations océanographiques de Brest à Plymouth enregistrent une signature artificielle jaillie de la fosse des Sept-Îles. Impossible à étouffer, impossible à attribuer à une tempête.',
      'Le docteur Kern se présente lui-même à la préfecture maritime avec ses anciens dossiers. En réveillant l’expérience de 1979, vous n’avez pas seulement révélé un naufrage maquillé : vous avez forcé toute une génération à regarder ce que l’océan gardait enfoui.',
    ],
  },
  silence_kermor: {
    id: 'silence_kermor',
    number: 5,
    total: 5,
    tag: 'Fin tragique',
    title: 'Le Silence de Kermor',
    subtitle: 'La lanterne demeure éteinte et les preuves disparaissent',
    tone: 'tragic',
    visual: 'courtyard',
    mood: 'storm',
    epilogue: [
      'Face à la violence de la tempête et au regard glacé de Nolan, vous reculez d’un pas. Le bruit sec du verrou qui se referme scelle la nuit entière.',
      'Au petit matin, <em>Le Cormoran</em> vous ramène sur la côte dans un silence de plomb. Lorsque la mer se calme deux jours plus tard, il ne reste plus rien de la cale — ni pince, ni bobine, ni trace de Tanguy Morvan.',
      'Le phare de Kermor sera rallumé officiellement une semaine après, comme si rien ne s’était jamais passé. Parfois, les soirs de brume, vous croyez encore entendre la plainte sourde du cargo qui passait à l’ouest.',
    ],
  },
};

export const ENDING_ORDER = [
  'lumiere_rallumee',
  'pacte_brouillard',
  'frequence_fantome',
  'echo_profondeurs',
  'silence_kermor',
];

export type StructureId = 'ets-givers' | 'givers-chicken' | 'green-land' | 'givers-auto-service';

export interface PhoneContact {
  display: string;
  tel: string;
  whatsapp: string;
}

export interface StructureProfile {
  id: Exclude<StructureId, 'ets-givers'>;
  name: string;
  nameNote?: string;
  domainLabel: string;
  tagline: string;
  description: string;
  logoSrc: string;
  logoAlt: string;
  heroImageSrc: string;
  heroImageAlt: string;
  secondaryImageSrc?: string;
  secondaryImageAlt?: string;
  email: string;
  emailNote?: string;
  highlights: {
    title: string;
    detail: string;
  }[];
  editableNote: string;
}

export const SHARED_PHONES: PhoneContact[] = [
  {
    display: '+237 655 866 042',
    tel: '+237655866042',
    whatsapp: '237655866042',
  },
  {
    display: '+237 695 992 224',
    tel: '+237695992224',
    whatsapp: '237695992224',
  },
];

/**
 * Informations modifiables pour l'établissement principal ETS GIVERS.
 * Pour intégrer le logo officiel d'ETS GIVERS dès qu'il sera fourni,
 * renseignez `officialLogoUrl` avec le chemin du fichier image (ex: '/assets/logos/ets-givers.png').
 */
export const ETS_GIVERS_INFO = {
  name: 'ETS GIVERS',
  officialLogoUrl: null as string | null,
  heroImageSrc: '/src/assets/images/hero_ets_givers_clean_1795783362090.jpg',
  heroImageAlt: 'Siège institutionnel moderne aux façades blanches et verre bleu foncé représentant ETS GIVERS',
  headline: 'Un établissement structuré autour de pôles spécialisés',
  subheadline:
    'ETS GIVERS fédère des structures distinctes opérant dans l’aviculture, l’agriculture et les services automobiles, chacune dotée de sa propre identité et de son expertise métier.',
  aboutIntro:
    'Établissement principal de référence, ETS GIVERS assure la coordination et le développement de ses différentes entités opérationnelles tout en préservant l’identité, la spécialisation et la qualité de service propres à chaque domaine.',
  aboutPillars: [
    {
      number: '01',
      title: 'Gouvernance & Coordination',
      description:
        'Un cadre organisationnel solide qui accompagne la croissance et la pérennité de chaque structure associée.',
    },
    {
      number: '02',
      title: 'Identités Indépendantes',
      description:
        'Chaque pôle conserve son image, ses standards métier et son interlocuteur dédié afin de répondre précisément aux attentes de ses clients.',
    },
    {
      number: '03',
      title: 'Proximité & Réactivité',
      description:
        'Des canaux de contact directs par téléphone, WhatsApp et messagerie électronique pour traiter rapidement chaque demande.',
    },
  ],
  editableSpaceNote:
    'Espace dédié aux informations institutionnelles complémentaires (historique, adresse du siège, agréments et documents officiels à intégrer).',
};

export const STRUCTURES: StructureProfile[] = [
  {
    id: 'givers-chicken',
    name: 'GIVERS CHICKEN',
    domainLabel: 'Aviculture · Production · Transformation · Commercialisation',
    tagline: 'Une filière avicole dédiée à la qualité, de l’élevage à la commercialisation.',
    description:
      'GIVERS CHICKEN réunit les activités d’élevage, de production, de transformation et de mise en marché de produits avicoles, avec une attention constante portée à l’hygiène, au suivi sanitaire et à la régularité d’approvisionnement.',
    logoSrc: '/assets/logos/givers-chicken.png',
    logoAlt: 'Logo officiel GIVERS CHICKEN avec GIVERS en jaune, CHICKEN en rouge et la crête au-dessus du S',
    heroImageSrc: '/src/assets/images/givers_chicken_cameroon_1795785542791.jpg',
    heroImageAlt: 'Élevage avicole moderne et propre pour GIVERS CHICKEN',
    email: 'giverschicken@gmail.com',
    highlights: [
      {
        title: 'Élevage & Suivi sanitaire',
        detail: 'Conduite d’élevage structurée dans des installations adaptées au bien-être et à la croissance du cheptel.',
      },
      {
        title: 'Production avicole',
        detail: 'Approvisionnement régulier destiné aux particuliers, professionnels de la restauration et distributeurs.',
      },
      {
        title: 'Transformation maîtrisée',
        detail: 'Préparation et conditionnement respectant des normes strictes de propreté et de fraîcheur.',
      },
      {
        title: 'Commercialisation directe',
        detail: 'Distribution soignée et prise de commande directe par téléphone, WhatsApp ou e-mail.',
      },
    ],
    editableNote:
      'Espace modifiable : formats de conditionnement, capacités de production et points de retrait à préciser selon les disponibilités.',
  },
  {
    id: 'green-land',
    name: 'GREEN LAND',
    nameNote: 'Dénomination en cours de confirmation définitive (logo associé : Green Hand)',
    domainLabel: 'Agriculture · Cultures vivrières · Transformation agricole',
    tagline: 'Valoriser la terre et ses récoltes à travers des cultures essentielles et durables.',
    description:
      'GREEN LAND développe des activités de production agricole et de transformation autour de cultures clés : manioc, piment, maïs et pastèque, ainsi que leurs dérivés agricoles destinés aux marchés locaux et partenaires.',
    logoSrc: '/assets/aistudio/Screenshot_20261126_152338_SHAREit_1__f1a73094.jpg',
    logoAlt: 'Logo vert fourni pour la structure agricole (main soutenant le globe terrestre avec feuillage)',
    heroImageSrc: '/src/assets/images/green_land_agriculture_1795783341504.jpg',
    heroImageAlt: 'Récolte agricole de manioc, piment, maïs et pastèque pour GREEN LAND',
    email: 'greenland@gmail.com',
    emailNote: 'E-mail provisoire',
    highlights: [
      {
        title: 'Manioc & Dérivés',
        detail: 'Culture de manioc destinée aussi bien à la vente fraîche qu’aux circuits de transformation agricole.',
      },
      {
        title: 'Piment & Maïs',
        detail: 'Production saisonnière suivie avec soin pour garantir la qualité gustative et la conservation des récoltes.',
      },
      {
        title: 'Pastèque',
        detail: 'Culture maraîchère et fruitière récoltée à maturité pour une fraîcheur optimale à la livraison.',
      },
      {
        title: 'Produits agricoles & Transformations',
        detail: 'Valorisation des récoltes par le tri, le conditionnement et la transformation adaptée aux besoins clients.',
      },
    ],
    editableNote:
      'Espace modifiable : confirmation définitive de l’intitulé de la structure, calendrier des récoltes et liste détaillée des produits transformés.',
  },
  {
    id: 'givers-auto-service',
    name: 'GIVERS AUTO SERVICE',
    domainLabel: 'Location de véhicules · Voitures de luxe · Services automobiles',
    tagline: 'Location de véhicules de prestige et accompagnement automobile sur mesure.',
    description:
      'GIVERS AUTO SERVICE propose un service dédié à la location de véhicules, à la présentation de véhicules disponibles et aux services automobiles pour les déplacements professionnels, événements et besoins privés.',
    logoSrc: '/assets/aistudio/Screenshot_20261126_152311_SHAREit_d09ef75e.jpg',
    logoAlt: 'Logo GIVERS AUTO SERVICE orange et noir avec silhouette automobile et mention Location voiture de Luxe',
    heroImageSrc: '/src/assets/images/givers_auto_luxury_1795783342694.jpg',
    heroImageAlt: 'SUV de luxe noir dans un espace d’exposition moderne pour GIVERS AUTO SERVICE',
    secondaryImageSrc: '/src/assets/images/givers_auto_fleet_clean_1795783416391.jpg',
    secondaryImageAlt: 'Berline de direction et SUV disponibles pour location chez GIVERS AUTO SERVICE',
    email: 'giversautoservice@gmail.com',
    highlights: [
      {
        title: 'Location de véhicules',
        detail: 'Mise à disposition de véhicules adaptés aux déplacements d’affaires, cérémonies et trajets privés.',
      },
      {
        title: 'Présentation des véhicules disponibles',
        detail: 'Sélection de berlines et SUV entretenus avec rigueur ; disponibilité confirmée sur demande directe.',
      },
      {
        title: 'Services automobiles',
        detail: 'Suivi technique, préparation des véhicules et accompagnement attentif avant et pendant la location.',
      },
      {
        title: 'Renseignements & Réservation',
        detail: 'Traitement rapide des demandes de disponibilité, conditions de location et réservations par contact direct.',
      },
    ],
    editableNote:
      'Espace modifiable : modèles précis en flotte, conditions de location et options avec ou sans chauffeur à renseigner selon disponibilité.',
  },
];

export const AUTO_FLEET_CATEGORIES = [
  {
    id: 'berlines-luxe',
    category: 'Berlines de prestige',
    usage: 'Déplacements exécutifs · Cérémonies · Accueil VIP',
    description:
      'Véhicules confortables et élégants dédiés aux trajets professionnels, réceptions officielles et déplacements urbains.',
    availabilityLabel: 'Disponibilité sur demande',
  },
  {
    id: 'suv-haut-de-gamme',
    category: 'SUV & 4x4 de direction',
    usage: 'Longs trajets · Missions · Confort tout-terrain',
    description:
      'Véhicules spacieux alliant tenue de route, sécurité et haut niveau d’équipement pour tous types d’itinéraires.',
    availabilityLabel: 'Disponibilité sur demande',
  },
  {
    id: 'services-dedies',
    category: 'Services & Accompagnement auto',
    usage: 'Préparation · Entretien · Assistance',
    description:
      'Inspection complète avant chaque mise en circulation et suivi personnalisé pour garantir la fiabilité de chaque trajet.',
    availabilityLabel: 'Sur rendez-vous',
  },
];

export const ACTIVITY_DOMAINS = [
  {
    number: '01',
    structureId: 'givers-chicken' as const,
    structureName: 'GIVERS CHICKEN',
    domain: 'Aviculture & Agroalimentaire',
    summary:
      'Élevage avicole, production régulière, transformation hygiénique et commercialisation de produits avicoles.',
  },
  {
    number: '02',
    structureId: 'green-land' as const,
    structureName: 'GREEN LAND',
    domain: 'Agriculture & Transformation',
    summary:
      'Production agricole de manioc, piment, maïs et pastèque, ainsi que transformation et valorisation des récoltes.',
  },
  {
    number: '03',
    structureId: 'givers-auto-service' as const,
    structureName: 'GIVERS AUTO SERVICE',
    domain: 'Mobilité & Automobile',
    summary:
      'Location de véhicules de luxe et de tourisme, présentation de flotte disponible et services automobiles dédiés.',
  },
];

export const SERVICES_LIST = [
  {
    number: '01',
    title: 'Approvisionnement en produits avicoles',
    structure: 'GIVERS CHICKEN',
    description:
      'Fourniture pour particuliers, commerces et professionnels de la restauration avec prise de commande directe.',
  },
  {
    number: '02',
    title: 'Fourniture de récoltes et produits agricoles transformés',
    structure: 'GREEN LAND',
    description:
      'Mise à disposition de manioc, piment, maïs, pastèque et préparations agricoles selon la saisonnalité.',
  },
  {
    number: '03',
    title: 'Location de véhicules & Réservations sur mesure',
    structure: 'GIVERS AUTO SERVICE',
    description:
      'Réservation simple de véhicules disponibles, accompagnement automobile et traitement rapide des demandes.',
  },
  {
    number: '04',
    title: 'Orientation & Coordination client',
    structure: 'ETS GIVERS',
    description:
      'Accueil centralisé et redirection efficace vers l’interlocuteur qualifié de la structure concernée.',
  },
];

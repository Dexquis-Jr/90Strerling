import NocateeParkway4 from "../Images/NocateeParkway4.png";
import Notecate_2 from "../Images/Notecate_2.jpg";
import terminal4_1 from "../Images/terminal4_1.jpg";
import terminal4_2 from "../Images/terminal4_2.jpg";
import terminal4_3 from "../Images/terminal4_3.jpg";
import boston_longflow_1 from "../Images/boston-longflow_1.webp";
import boston_longflow_2 from "../Images/boston-longflow_2.jpg";
import boston_longflow_3 from "../Images/boston-longflow_3.jpg";
import bradley_1 from "../Images/bradley_1.jpeg";
import bradley_2 from "../Images/bradley_2.webp";
import charlote_1 from "../Images/charlote_1.webp";
import charlote_2 from "../Images/charlote_2.webp";
import charlote_3 from "../Images/charlote_3.webp";
import zanzan_1 from "../Images/zanzan_1.jpg";
import zanzan_2 from "../Images/zanzan_2.webp";

import stvLogo from "../Images/logoPartenaires/STV.svg";
import synergieLogo from "../Images/logoPartenaires/SYNERGIE AFRIQUE - Logo.avif";
import voipLogo from "../Images/logoPartenaires/VOIP.png";
import bpLogo from "../Images/logoPartenaires/b&p.png";
import terraLogo from "../Images/logoPartenaires/logoterra.jpeg";
import plasserLogo from "../Images/logoPartenaires/plasser_american_corporation_logo.jpeg";

export const siteContent = {
  fr: {
    principles: [
      {
        number: "01",
        title: "Financer",
        text: "Créer les moyens financiers nécessaires pour transformer les idées et les projets en réalisations concrètes.",
      },
      {
        number: "02",
        title: "Planifier",
        text: "Structurer chaque projet avec une approche rigoureuse, transparente et adaptée aux besoins du client.",
      },
      {
        number: "03",
        title: "Construire",
        text: "Réaliser des infrastructures durables, performantes et pensées pour les générations futures.",
      },
      {
        number: "04",
        title: "Activer",
        text: "Mettre en service les infrastructures, les technologies et les systèmes afin de créer un impact réel.",
      },
      {
        number: "05",
        title: "Exploiter",
        text: "Assurer la continuité, la maintenance et l’amélioration des actifs sur le long terme.",
      },
    ],
    expertise: [
      {
        title: "Grands ouvrages",
        text: "Universités, campus, logements, hôtels, autoroutes, ponts, aéroports, chemins de fer et barrages.",
        icon: "Building2",
      },
      {
        title: "Eau & assainissement",
        text: "Réseaux d’eau, traitement des eaux usées, dessalement et solutions d’assainissement.",
        icon: "Droplets",
      },
      {
        title: "Énergie propre",
        text: "Énergie solaire, électrification rurale, production électrique et valorisation énergétique des déchets.",
        icon: "Zap",
      },
      {
        title: "Technologies",
        text: "Cloud, IoT, analytique, cybersécurité, fibre optique, réseaux et infrastructures numériques.",
        icon: "Cpu",
      },
      {
        title: "Télécommunications",
        text: "Connectivité, internet haut débit, communication, affichage numérique et câblage.",
        icon: "RadioTower",
      },
      {
        title: "Gestion de projets",
        text: "PMO, contrôle qualité, suivi des KPI, respect des SLA, budget et excellence opérationnelle.",
        icon: "ChartNoAxesCombined",
      },
    ],
    projects: [
      {
        title: "Électrification rurale du Zanzan",
        location: "Bouna, district du Zanzan, Côte d’Ivoire",
        category: "Énergie",
        amount: "Budget annoncé dans le dossier : 7 milliards FCFA",
        status: "to-confirm",
        statusNote: "Le calendrier communiqué dans le dossier allait de février 2024 à novembre 2026. Cette échéance étant passée, l’état actuel des travaux et leur réception doivent être confirmés par 90 Sterling Road ou le maître d’ouvrage avant toute publication comme projet achevé ou encore en cours.",
        image: zanzan_1,
        images: [zanzan_1, zanzan_2],
        text: "Travaux d’électrification rurale HTA-BT-EP-BR. Le dossier mentionne CI Énergies comme client, Groupe SNE comme partenaire et une équipe de 30 personnes.",
        source: "Dossier institutionnel de 90 Sterling Road Inc. — statut à actualiser.",
      },
      {
        title: "Programme intégré d’investissements de Bangolo",
        location: "Bangolo et Béoué-Zagna, Côte d’Ivoire",
        category: "Développement territorial",
        amount: "Programme annoncé : 42 milliards FCFA",
        status: "preparation",
        statusNote: "Programme annoncé en septembre 2026 ; les sources consultées évoquent des discussions contractuelles et la préparation des travaux.",
        images: [],
        text: "Programme annoncé comprenant notamment une unité de transformation du cacao, un marché moderne, un hôtel, une morgue, une unité industrielle, un centre de formation technique et une académie de football.",
        source: "Agence Ivoirienne de Presse, 4 septembre 2026.",
        sourceUrl: "https://www.aip.ci/cote-divoire-aip-lentreprise-americaine-90-sterling-road-en-visite-a-bangolo-pour-un-programme-dinvestissements-de-42-milliards-fcfa/",
      },
      {
        title: "Projet de 2 000 logements pour les pompiers civils",
        location: "Côte d’Ivoire",
        category: "Logement social",
        amount: "Objectif annoncé : 2 000 logements",
        status: "preparation",
        statusNote: "Un partenariat a été annoncé en 2018. Le rôle contractuel exact de 90 Sterling Road et la réalisation des logements ne sont pas établis par la source.",
        images: [],
        text: "Projet de construction de logements sociaux destiné aux pompiers civils. 90 Sterling Road est cité parmi les partenaires de l’initiative.",
        source: "Abidjan.net, 7 novembre 2018.",
        sourceUrl: "https://news.abidjan.net/articles/647492/logements-sociaux-finalisation-dun-projet-de-construction-de-2000-logements-pour-les-pompiers-civils-de-cote-divoire",
      },
      {
        title: "Projet ferroviaire Abidjan–Ferkessédougou",
        location: "Abidjan – Yamoussoukro – Ferkessédougou, Côte d’Ivoire",
        category: "Transport ferroviaire",
        amount: "Phase de structuration et de facilitation",
        status: "preparation",
        statusNote: "Le rapport public consulté décrit des démarches administratives, la facilitation d’accords et une manifestation d’intérêt ; il ne confirme pas la construction de la ligne.",
        images: [],
        text: "Contribution mentionnée à la structuration du projet ferroviaire, à la sélection de partenaires et aux démarches auprès de l’État.",
        source: "Rapport de suivi UA2P/PAGDS, quatrième trimestre 2025.",
        
      },
      {
        title: "Nocatee Parkway",
        location: "Floride, États-Unis",
        category: "Autoroute & ponts",
        amount: "Projet autoroutier",
        status: "group-reference",
        image: NocateeParkway4,
        images: [NocateeParkway4, Notecate_2],
        text: "Soutien technique pour une autoroute à accès limité et plusieurs structures de ponts.",
      },
      {
        title: "JFK Delta Terminal 4",
        location: "Queens, New York, États-Unis",
        category: "Aéroport",
        amount: "$1,4 milliard",
        status: "group-reference",
        image: terminal4_1,
        images: [terminal4_1, terminal4_2, terminal4_3],
        text: "Programme d’agrandissement, de modernisation et de réaménagement du terminal 4 de JFK.",
      },
      {
        title: "Longfellow Bridge",
        location: "Massachusetts, États-Unis",
        category: "Pont",
        amount: "$255 millions",
        status: "group-reference",
        image: boston_longflow_1,
        images: [boston_longflow_1, boston_longflow_2, boston_longflow_3],
        text: "Reconstruction d’un lien routier essentiel entre Cambridge et Boston.",
      },
      {
        title: "Bradley Terminal B",
        location: "Connecticut, États-Unis",
        category: "Aéroport",
        amount: "$1,1 milliard",
        status: "group-reference",
        image: bradley_1,
        images: [bradley_1, bradley_2],
        text: "Conception et développement d’un campus aéroportuaire comprenant terminal, parking et équipements.",
      },
      {
        title: "South Corridor Light Rail",
        location: "Charlotte, États-Unis",
        category: "Transport ferroviaire",
        amount: "$115 millions",
        status: "group-reference",
        image: charlote_1,
        images: [charlote_1, charlote_2, charlote_3],
        text: "Soutien à la gestion de projet, conception technique et systèmes de transport léger sur rail.",
      },
    ],
    leaders: [
      {
        name: "Dwight Charlton",
        role: "Président fondateur",
        text: "Fondateur de 90 Sterling Road Inc., spécialiste du développement commercial, des alliances stratégiques et de la gestion de projets de construction.",
      },
      {
        name: "Glussedoue Alain Dessea",
        role: "Vice-président",
        text: "Expert en communication, traduction, relations gouvernementales et développement de 90 Sterling Road en Côte d’Ivoire.",
      },
      {
        name: "Rick Genoski",
        role: "Président directeur général",
        text: "Professionnel de la construction avec plus de 40 ans d’expérience dans les infrastructures, la logistique et la gestion de projets.",
      },
      {
        name: "Anthony Carrucci",
        role: "Chief Asset Officer",
        text: "Responsable de la gestion des actifs techniques, du cycle de vie des biens et du décommissionnement.",
      },
      {
        name: "David Wilson",
        role: "Directeur financier",
        text: "Cadre financier et expert en comptabilité, audits, fusions-acquisitions et conseil stratégique.",
      },
      {
        name: "Steven T. Sung",
        role: "Chief Compliance Officer",
        text: "Responsable des fonctions juridiques, de l’éthique, de la conformité, de l’audit et de la gestion des risques.",
      },
      {
        name: "Yuriy Stus",
        role: "Chief Technology Officer",
        text: "Expert des centres de données, réseaux, cloud, stockage, cybersécurité et environnements numériques.",
      },
      // {
      //   name: "Firmin Nkamleu Ngassam",
      //   role: "Vice-président du développement de projets",
      //   text: "Ingénieur électrique spécialisé dans l’énergie, le photovoltaïque et l’électrification en Afrique.",
      // },
    ],
  },
  en: {
    principles: [
      {
        number: "01",
        title: "Finance",
        text: "Create the financial resources needed to turn ideas and projects into tangible achievements.",
      },
      {
        number: "02",
        title: "Plan",
        text: "Structure every project with a rigorous, transparent approach tailored to client needs.",
      },
      {
        number: "03",
        title: "Build",
        text: "Deliver durable, high-performance infrastructure designed for future generations.",
      },
      {
        number: "04",
        title: "Activate",
        text: "Commission infrastructure, technologies and systems to create real impact.",
      },
      {
        number: "05",
        title: "Operate",
        text: "Drive continuity, maintenance and long-term asset improvement.",
      },
    ],
    expertise: [
      {
        title: "Major infrastructure",
        text: "Universities, campuses, housing, hotels, highways, bridges, airports, rail lines and dams.",
        icon: "Building2",
      },
      {
        title: "Water & sanitation",
        text: "Water networks, wastewater treatment, desalination and sanitation solutions.",
        icon: "Droplets",
      },
      {
        title: "Clean energy",
        text: "Solar energy, rural electrification, power generation and energy recovery from waste.",
        icon: "Zap",
      },
      {
        title: "Technologies",
        text: "Cloud, IoT, analytics, cybersecurity, fiber optics, networks and digital infrastructure.",
        icon: "Cpu",
      },
      {
        title: "Telecommunications",
        text: "Connectivity, high-speed internet, communications, digital signage and cabling.",
        icon: "RadioTower",
      },
      {
        title: "Project management",
        text: "PMO, quality control, KPI tracking, SLA compliance, budget oversight and operational excellence.",
        icon: "ChartNoAxesCombined",
      },
    ],
    projects: [
      {
        title: "Zanzan Rural Electrification",
        location: "Bouna, Zanzan District, Côte d’Ivoire",
        category: "Energy",
        amount: "Budget stated in the company dossier: CFAF 7 billion",
        status: "to-confirm",
        statusNote: "The company dossier gives a February 2024 to November 2026 schedule. As that date has passed, the current work status and formal handover must be confirmed by 90 Sterling Road or the project owner before publication as completed or ongoing.",
        image: zanzan_1,
        images: [zanzan_1, zanzan_2],
        text: "Rural electrification works covering HTA-BT-EP-BR. The dossier identifies CI Énergies as client, Groupe SNE as partner and a 30-person team.",
        source: "90 Sterling Road Inc. institutional dossier — status to be updated.",
      },
      {
        title: "Bangolo Integrated Investment Programme",
        location: "Bangolo and Béoué-Zagna, Côte d’Ivoire",
        category: "Regional development",
        amount: "Announced programme: CFAF 42 billion",
        status: "preparation",
        statusNote: "Announced in September 2026; sources describe contract discussions and preparation for works.",
        images: [],
        text: "Announced programme including a cocoa-processing plant, modern market, hotel, morgue, industrial unit, technical training centre and football academy.",
        source: "Ivorian Press Agency, 4 September 2026.",
        sourceUrl: "https://www.aip.ci/cote-divoire-aip-lentreprise-americaine-90-sterling-road-en-visite-a-bangolo-pour-un-programme-dinvestissements-de-42-milliards-fcfa/",
      },
      {
        title: "2,000 Housing Units for Civilian Firefighters",
        location: "Côte d’Ivoire",
        category: "Social housing",
        amount: "Announced target: 2,000 homes",
        status: "preparation",
        statusNote: "A partnership was announced in 2018. The source does not establish 90 Sterling Road’s exact contractual role or that the homes were built.",
        images: [],
        text: "Social housing project intended for civilian firefighters. 90 Sterling Road is named among the initiative’s partners.",
        source: "Abidjan.net, 7 November 2018.",
        sourceUrl: "https://news.abidjan.net/articles/647492/logements-sociaux-finalisation-dun-projet-de-construction-de-2000-logements-pour-les-pompiers-civils-de-cote-divoire",
      },
      {
        title: "Abidjan–Ferkessédougou Railway Project",
        location: "Abidjan – Yamoussoukro – Ferkessédougou, Côte d’Ivoire",
        category: "Rail transport",
        amount: "Structuring and facilitation phase",
        status: "preparation",
        statusNote: "The public report describes administrative steps, facilitation of agreements and an expression of interest; it does not confirm construction of the line.",
        images: [],
        text: "Reported contribution to project structuring, partner selection and engagement with the State.",
        source: "UA2P/PAGDS monitoring report, Q4 2025.",
        sourceUrl: "https://www.gouv.ci/",
      },
      {
        title: "Nocatee Parkway",
        location: "Florida, United States",
        category: "Highway & bridges",
        amount: "Highway project",
        status: "group-reference",
        image: NocateeParkway4,
        images: [NocateeParkway4, Notecate_2],
        text: "Technical support for a limited-access highway and multiple bridge structures.",
      },
      {
        title: "JFK Delta Terminal 4",
        location: "Queens, New York, United States",
        category: "Airport",
        amount: "$1.4 billion",
        status: "group-reference",
        image: terminal4_1,
        images: [terminal4_1, terminal4_2, terminal4_3],
        text: "Expansion, modernization and redevelopment program for JFK Terminal 4.",
      },
      {
        title: "Longfellow Bridge",
        location: "Massachusetts, United States",
        category: "Bridge",
        amount: "$255 million",
        status: "group-reference",
        image: boston_longflow_1,
        images: [boston_longflow_1, boston_longflow_2, boston_longflow_3],
        text: "Reconstruction of a critical road link between Cambridge and Boston.",
      },
      {
        title: "Bradley Terminal B",
        location: "Connecticut, United States",
        category: "Airport",
        amount: "$1.1 billion",
        status: "group-reference",
        image: bradley_1,
        images: [bradley_1, bradley_2],
        text: "Design and development of an airport campus with terminal, parking and support systems.",
      },
      {
        title: "South Corridor Light Rail",
        location: "Charlotte, United States",
        category: "Rail transport",
        amount: "$115 million",
        status: "group-reference",
        image: charlote_1,
        images: [charlote_1, charlote_2, charlote_3],
        text: "Support for project management, technical design and light rail systems.",
      },
    ],
    leaders: [
      {
        name: "Dwight Charlton",
        role: "Founder and President",
        text: "Founder of 90 Sterling Road Inc., specialist in commercial development, strategic alliances and construction project management.",
      },
      {
        name: "Glussedoue Alain Dessea",
        role: "Vice President",
        text: "Expert in communication, translation, government relations and business development for 90 Sterling Road in Côte d’Ivoire.",
      },
      {
        name: "Rick Genoski",
        role: "President and CEO",
        text: "Construction professional with more than 40 years of experience in infrastructure, logistics and project management.",
      },
      {
        name: "Anthony Carrucci",
        role: "Chief Asset Officer",
        text: "Responsible for technical asset management, lifecycle planning and decommissioning.",
      },
      {
        name: "David Wilson",
        role: "Finance Director",
        text: "Finance professional and expert in accounting, audits, mergers and acquisitions and strategic advisory.",
      },
      {
        name: "Steven T. Sung",
        role: "Chief Compliance Officer",
        text: "Responsible for legal affairs, ethics, compliance, audit and risk management.",
      },
      {
        name: "Yuriy Stus",
        role: "Chief Technology Officer",
        text: "Expert in data centers, networking, cloud, storage, cybersecurity and digital environments.",
      },
      {
        name: "Firmin Nkamleu Ngassam",
        role: "Vice President, Project Development",
        text: "Electrical engineer specialized in energy, photovoltaics and electrification in Africa.",
      },
    ],
  },
};

export const getSiteContent = (language = "fr") => {
  return siteContent[language] || siteContent.fr;
};

export const principles = siteContent.fr.principles;
export const expertise = siteContent.fr.expertise;
export const projects = siteContent.fr.projects;
export const leaders = siteContent.fr.leaders;

export const partnerLogos = {
  "PLASSER AMERICAN CORPORATION": plasserLogo,
  "STV, INC.": stvLogo,
  "EMPIRE VOIP, INC.": voipLogo,
  "TERRA, LTD.": terraLogo,
  "SYNERGIE AFRIQUE": synergieLogo,
  "BP WATER TECHNOLOGIES SRL": bpLogo,
};

export const partners = [
  "DICTACO INTERNATIONAL",
  "GENERAL ELECTRIC",
  "PLASSER AMERICAN CORPORATION",
  "STV, INC.",
  "EMPIRE VOIP, INC.",
  "JACC",
  "GLOBALCO CENTRAL, INC.",
  "OBSIDEO CONSULTING, LTD",
  "PROJETS ELIZAYO",
  "TERRA, LTD.",
  "SYNERGIE AFRIQUE",
  "EXPERT MANAGEMENT",
  "ENERGY EFFICIENT",
  "BP WATER TECHNOLOGIES SRL",
];

import { createContext, useContext, useState, type ReactNode } from "react";

export type Lang = "en" | "fr";

const translations = {
  en: {
    // Navbar
    navProblem: "Problem",
    navSolution: "Solution",
    navHowItWorks: "How It Works",
    navROI: "ROI",
    navFAQ: "FAQ",
    navBookDemo: "Book a Demo",

    // Hero
    heroBadge: "Built for HVAC & Plumbing Companies",
    heroTitle: "Never Miss Another",
    heroTypingWords: ["HVAC Emergency", "Plumbing Call", "Service Job", "After-Hours Call"],
    heroSub: "Turn missed calls into booked jobs 24/7 — even when your crew is on-site, driving, or after hours.",
    heroDesc: "AI answers the phone, qualifies the issue, books the appointment, and instantly alerts dispatch.",
    heroCTA1: "Book a Free 10-Minute Demo",
    heroCTA2: "See How It Works",
    stat1: "24/7",
    stat1Label: "Call Coverage",
    stat2Label: "Call Capture Rate",
    stat3: "<30s",
    stat3Label: "Response Time",

    // Live call badge
    call1Title: "Incoming Call Answered",
    call1Sub: "Emergency furnace repair — booked",
    call2Title: "Job Alert Sent",
    call2Sub: "Burst pipe — dispatched to technician",
    call3Title: "After-Hours Call Captured",
    call3Sub: "AC emergency — scheduled 8 AM",
    call4Title: "Missed Call Recovered",
    call4Sub: "Water heater replacement — booked",

    // Problem
    problemLabel: "THE PROBLEM",
    problemTitle: "Every Missed Call Could Be a",
    problemTitleHighlight: "$500–$1,500",
    problemTitleEnd: "Job Lost",
    problemDesc: "When your technicians are fixing a furnace, on a roof, under a sink, driving between jobs, or off the clock — no one answers incoming calls.",
    problemBullets: [
      "Lost emergency jobs worth $500–$1,500+",
      "Missed no-heat or burst pipe calls",
      "Frustrated homeowners who won't call back",
      "Competitors win the customer instead",
      "Wasted ad spend on leads that never connect",
    ],
    problemQuote: '"Most customers won\'t call twice.',
    problemQuoteHighlight: "They call the next company.",
    missedCallsToday: "3 Missed Calls Today",
    missedCallsRevenue: "Estimated lost revenue:",

    // Solution
    solutionLabel: "THE SOLUTION",
    solutionTitle1: "Your 24/7 AI Dispatcher",
    solutionTitle2: "Never Misses a Call",
    solutionDesc: "A fully done-for-you system that captures, qualifies, and books every opportunity.",
    solCard1Title: "Answers Instantly",
    solCard1Desc: "Picks up overflow and after-hours calls before the caller hangs up.",
    solCard2Title: "Qualifies Emergencies",
    solCard2Desc: "Identifies HVAC and plumbing emergencies with smart AI questioning.",
    solCard3Title: "Books Appointments",
    solCard3Desc: "Schedules directly into your calendar — no manual follow-up.",
    solCard4Title: "SMS Dispatch Summaries",
    solCard4Desc: "Sends detailed dispatch summaries to your team via text message.",
    solCard5Title: "Follows Up Missed Calls",
    solCard5Desc: "Automatically sends follow-up texts to missed callers.",
    solCard6Title: "Escalates Urgent Jobs",
    solCard6Desc: "Routes critical calls and alerts in real time when needed.",
    solutionFooter: "It works while your team focuses on doing the actual work.",

    // How it works
    howLabel: "HOW IT WORKS",
    howTitle: "Three Steps. Zero Missed Calls.",
    step1Title: "Customer Calls",
    step1Desc: "Incoming call is instantly answered by AI — no hold music, no voicemail, no waiting.",
    step2Title: "AI Handles the Call",
    step2Desc: "Qualifies the issue, asks the right questions, and captures all the details automatically.",
    step3Title: "Job Booked + Alert Sent",
    step3Desc: "Appointment booked into your calendar. Summary sent to owner and dispatcher instantly.",

    // ROI
    roiLabel: "THE ROI",
    roiTitle1: "Recover Just",
    roiTitleHighlight: "2 Extra Jobs",
    roiTitle2: "and It Pays for Itself",
    roiDesc: "Recovering just 2–3 missed calls per month makes this system pure profit.",
    roiBold: "This is one of the easiest ROI decisions for service business owners.",
    roiFurnace: "Furnace Repair",
    roiBurst: "Burst Pipe Fix",
    roiAC: "AC Emergency",
    roiWater: "Water Heater Replacement",

    // Ideal client
    clientLabel: "WHO IT'S FOR",
    clientTitle: "Built for Growing Home Service Companies",
    clientHVAC: "HVAC Companies",
    clientPlumbing: "Plumbing Companies",
    clientElectrical: "Electrical Contractors",
    clientRoofing: "Roofing Companies",
    clientLocksmith: "Locksmiths",
    clientGarage: "Garage Door Repair",
    clientQualifier: "Best for teams with",
    clientQualifierHighlight: "3–20 technicians",
    clientQualifierEnd: "handling emergency calls.",

    // Guarantee
    guaranteeTitle: "Our 30-Day Missed Call Recovery Guarantee",
    guaranteeDesc1: "If we don't help you recover at least",
    guaranteeHighlight: "5 missed calls",
    guaranteeDesc2: "in the first 30 days, we continue optimizing for free until we do.",
    guaranteeSub: "Zero fluff. Pure accountability.",
    guaranteeBadge: "30-Day Performance Guarantee — Risk Free",

    // FAQ
    faqLabel: "FAQ",
    faqTitle: "Frequently Asked Questions",
    faq1Q: "Will customers know they are speaking to AI?",
    faq1A: "No — the system uses natural, human-like voice responses. Most callers won't notice, and urgent calls can always be routed to a human.",
    faq2Q: "What happens if the AI can't handle a situation?",
    faq2A: "The system can escalate calls, send alerts, or transfer to a real person when needed.",
    faq3Q: "Can this integrate with my current scheduling software?",
    faq3A: "Yes — it integrates with tools like Google Calendar, Jobber, Housecall Pro, and other CRMs.",
    faq4Q: "What if I already have a receptionist?",
    faq4A: "This system supports your team by handling overflow and after-hours calls, reducing workload and missed opportunities.",
    faq5Q: "How quickly can this be set up?",
    faq5A: "Most systems are live within 7–14 days including setup, testing, and optimization.",
    faq6Q: "How do I know it's working?",
    faq6A: "You'll receive call logs, summaries, and reports showing how many calls were captured and converted into bookings.",

    // Final CTA
    ctaTitle: "Stop Letting Missed Calls Go to Competitors",
    ctaDesc: "Every missed call is revenue your competitor is happy to take.",
    ctaButton: "Book My Free Demo",
    ctaSub: "See exactly how this works for your business in just 10 minutes.",

    // Footer
    footerDesc: "AI booking systems for home service businesses by KeepResponse AI. Never miss another emergency call.",
    footerQuickLinks: "Quick Links",
    footerContact: "Contact",
    footerRights: "All rights reserved.",
    footerPrivacy: "Privacy Policy",
    footerTerms: "Terms of Service",
  },

  fr: {
    // Navbar
    navProblem: "Problème",
    navSolution: "Solution",
    navHowItWorks: "Comment ça marche",
    navROI: "Rentabilité",
    navFAQ: "FAQ",
    navBookDemo: "Réserver une démo",

    // Hero
    heroBadge: "Conçu pour les entreprises CVC et plomberie",
    heroTitle: "Ne manquez plus jamais un",
    heroTypingWords: ["Urgence CVC", "Appel plomberie", "Travail de service", "Appel hors horaire"],
    heroSub: "Transformez les appels manqués en rendez-vous confirmés 24h/24, 7j/7 — même lorsque votre équipe est sur le terrain, en déplacement ou hors horaire.",
    heroDesc: "L'IA répond au téléphone, qualifie le problème, prend rendez-vous et alerte immédiatement le répartiteur.",
    heroCTA1: "Réserver une démo gratuite de 10 min",
    heroCTA2: "Voir comment ça marche",
    stat1: "24/7",
    stat1Label: "Couverture d'appels",
    stat2Label: "Taux de capture",
    stat3: "<30s",
    stat3Label: "Temps de réponse",

    // Live call badge
    call1Title: "Appel entrant répondu",
    call1Sub: "Réparation urgente de fournaise — réservé",
    call2Title: "Alerte envoyée",
    call2Sub: "Tuyau éclaté — technicien envoyé",
    call3Title: "Appel hors horaire capturé",
    call3Sub: "Urgence climatisation — prévu à 8h",
    call4Title: "Appel manqué récupéré",
    call4Sub: "Remplacement chauffe-eau — réservé",

    // Problem
    problemLabel: "LE PROBLÈME",
    problemTitle: "Chaque appel manqué pourrait être un travail perdu de",
    problemTitleHighlight: "500 $ – 1 500 $",
    problemTitleEnd: "",
    problemDesc: "Quand vos techniciens réparent une fournaise, sont sur un toit, sous un évier, entre deux chantiers ou hors service — personne ne répond au téléphone.",
    problemBullets: [
      "Travaux d'urgence perdus de 500 $ – 1 500 $+",
      "Appels manqués pour pannes de chauffage ou tuyaux éclatés",
      "Propriétaires frustrés qui ne rappelleront pas",
      "Les concurrents gagnent le client",
      "Dépenses publicitaires gaspillées sur des prospects jamais contactés",
    ],
    problemQuote: '"La plupart des clients ne rappellent pas.',
    problemQuoteHighlight: "Ils appellent la compagnie suivante.",
    missedCallsToday: "3 appels manqués aujourd'hui",
    missedCallsRevenue: "Revenu estimé perdu :",

    // Solution
    solutionLabel: "LA SOLUTION",
    solutionTitle1: "Votre répartiteur IA 24/7",
    solutionTitle2: "Ne manque jamais un appel",
    solutionDesc: "Un système clé en main qui capture, qualifie et réserve chaque opportunité.",
    solCard1Title: "Répond instantanément",
    solCard1Desc: "Répond aux appels en débordement et hors horaire avant que l'appelant ne raccroche.",
    solCard2Title: "Qualifie les urgences",
    solCard2Desc: "Identifie les urgences CVC et plomberie grâce à un questionnement IA intelligent.",
    solCard3Title: "Prend les rendez-vous",
    solCard3Desc: "Planifie directement dans votre calendrier — aucun suivi manuel.",
    solCard4Title: "Résumés SMS",
    solCard4Desc: "Envoie des résumés détaillés à votre équipe par message texte.",
    solCard5Title: "Relance les appels manqués",
    solCard5Desc: "Envoie automatiquement des textos de suivi aux appelants manqués.",
    solCard6Title: "Escalade les urgences",
    solCard6Desc: "Redirige les appels critiques et les alertes en temps réel.",
    solutionFooter: "Ça fonctionne pendant que votre équipe se concentre sur le vrai travail.",

    // How it works
    howLabel: "COMMENT ÇA MARCHE",
    howTitle: "Trois étapes. Zéro appel manqué.",
    step1Title: "Le client appelle",
    step1Desc: "L'appel entrant est instantanément pris en charge par l'IA — pas de musique d'attente, pas de messagerie vocale.",
    step2Title: "L'IA gère l'appel",
    step2Desc: "Qualifie le problème, pose les bonnes questions et capture tous les détails automatiquement.",
    step3Title: "Rendez-vous pris + Alerte envoyée",
    step3Desc: "Rendez-vous inscrit dans votre calendrier. Résumé envoyé au propriétaire et au répartiteur.",

    // ROI
    roiLabel: "LA RENTABILITÉ",
    roiTitle1: "Récupérez seulement",
    roiTitleHighlight: "2 travaux supplémentaires",
    roiTitle2: "et c'est rentable",
    roiDesc: "Récupérer seulement 2 à 3 appels manqués par mois rend ce système purement profitable.",
    roiBold: "C'est l'une des décisions de rentabilité les plus faciles pour les propriétaires d'entreprises de services.",
    roiFurnace: "Réparation de fournaise",
    roiBurst: "Réparation tuyau éclaté",
    roiAC: "Urgence climatisation",
    roiWater: "Remplacement chauffe-eau",

    // Ideal client
    clientLabel: "POUR QUI",
    clientTitle: "Conçu pour les entreprises de services à domicile en croissance",
    clientHVAC: "Entreprises CVC",
    clientPlumbing: "Entreprises de plomberie",
    clientElectrical: "Entrepreneurs en électricité",
    clientRoofing: "Entreprises de toiture",
    clientLocksmith: "Serruriers",
    clientGarage: "Réparation portes de garage",
    clientQualifier: "Idéal pour les équipes de",
    clientQualifierHighlight: "3 à 20 techniciens",
    clientQualifierEnd: "qui gèrent les appels d'urgence.",

    // Guarantee
    guaranteeTitle: "Notre garantie de récupération d'appels manqués sur 30 jours",
    guaranteeDesc1: "Si nous ne vous aidons pas à récupérer au moins",
    guaranteeHighlight: "5 appels manqués",
    guaranteeDesc2: "dans les 30 premiers jours, nous continuons d'optimiser gratuitement jusqu'à ce que ce soit fait.",
    guaranteeSub: "Zéro baratin. Pure responsabilité.",
    guaranteeBadge: "Garantie de performance 30 jours — Sans risque",

    // FAQ
    faqLabel: "FAQ",
    faqTitle: "Questions fréquemment posées",
    faq1Q: "Les clients sauront-ils qu'ils parlent à une IA ?",
    faq1A: "Non — le système utilise des réponses vocales naturelles et humaines. La plupart des appelants ne remarqueront pas, et les appels urgents peuvent toujours être redirigés vers un humain.",
    faq2Q: "Que se passe-t-il si l'IA ne peut pas gérer une situation ?",
    faq2A: "Le système peut escalader les appels, envoyer des alertes ou transférer vers une personne réelle si nécessaire.",
    faq3Q: "Peut-il s'intégrer à mon logiciel de planification actuel ?",
    faq3A: "Oui — il s'intègre avec des outils comme Google Calendar, Jobber, Housecall Pro et d'autres CRM.",
    faq4Q: "Et si j'ai déjà une réceptionniste ?",
    faq4A: "Ce système soutient votre équipe en gérant les appels en débordement et hors horaire, réduisant la charge de travail et les opportunités manquées.",
    faq5Q: "En combien de temps peut-on le mettre en place ?",
    faq5A: "La plupart des systèmes sont opérationnels en 7 à 14 jours, incluant la configuration, les tests et l'optimisation.",
    faq6Q: "Comment savoir si ça fonctionne ?",
    faq6A: "Vous recevrez des journaux d'appels, des résumés et des rapports montrant combien d'appels ont été capturés et convertis en réservations.",

    // Final CTA
    ctaTitle: "Arrêtez de laisser les appels manqués aller aux concurrents",
    ctaDesc: "Chaque appel manqué est un revenu que votre concurrent est heureux de prendre.",
    ctaButton: "Réserver ma démo gratuite",
    ctaSub: "Voyez exactement comment ça fonctionne pour votre entreprise en seulement 10 minutes.",

    // Footer
    footerDesc: "Systèmes de réservation IA pour les entreprises de services à domicile par KeepResponse AI. Ne manquez plus jamais un appel d'urgence.",
    footerQuickLinks: "Liens rapides",
    footerContact: "Contact",
    footerRights: "Tous droits réservés.",
    footerPrivacy: "Politique de confidentialité",
    footerTerms: "Conditions d'utilisation",
  },
} as const;

export type Translations = typeof translations.en;

const I18nContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
}>({
  lang: "en",
  setLang: () => {},
  t: translations.en,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const t = translations[lang];
  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}

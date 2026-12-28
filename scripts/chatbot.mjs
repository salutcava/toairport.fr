// Configuration du chatbot : npm run chatbot écrit chatbot.json (pages en
// français) et en/chatbot.json (pages en anglais).
//
// Aucune réponse n'est écrite ici. Le script relit les questions fréquentes
// déjà publiées (blocs JSON-LD FAQPage de chaque page) et les range par
// sujet. Corriger une réponse ou un tarif, c'est corriger sa page, puis
// relancer cette commande : `npm test` échoue si un fichier est en retard.
//
// Un même intitulé revient sur plusieurs pages (« Le prix est-il le même la
// nuit ? ») : le chatbot garde la première page qui le pose, dans l'ordre de
// PAGES.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const RACINE = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

const TELEPHONE = 'tel:+33761466823';
const WHATSAPP = 'https://wa.me/33761466823';

/**
 * Chaque page qui porte une FAQ, son sujet, et les mots qu'un visiteur tape
 * pour ce trajet (la recherche compare des mots, pas le sens). Une page à FAQ
 * absente d'ici fait échouer `npm test`.
 */
export const PAGES = {
  fr: [
    { page: 'tarifs', sujet: 'tarifs', mots: ['tarif', 'tarifs', 'prix', 'forfait', 'combien', 'coût'] },
    { page: 'reservation', sujet: 'tarifs', mots: ['réserver', 'réservation', 'commander', 'annulation', 'acompte'] },
    { page: 'taxi-paris-cdg', sujet: 'cdg', mots: ['cdg', 'roissy', 'charles de gaulle', 'aller', 'prix', 'combien', 'tarif'] },
    { page: 'taxi-cdg-paris', sujet: 'cdg', mots: ['cdg', 'roissy', 'charles de gaulle', 'arrivée', 'retour', 'prix', 'combien', 'tarif'] },
    { page: 'taxi-paris-orly', sujet: 'orly', mots: ['orly', 'aller', 'prix', 'combien', 'tarif'] },
    { page: 'taxi-orly-paris', sujet: 'orly', mots: ['orly', 'arrivée', 'retour', 'prix', 'combien', 'tarif'] },
    { page: 'taxi-orly-cdg', sujet: 'orly', mots: ['orly', 'cdg', 'roissy', 'correspondance', 'transfert'] },
    { page: 'taxi-montparnasse-orly', sujet: 'gares', mots: ['montparnasse', 'gare', 'orly', 'train'] },
    { page: 'taxi-austerlitz-orly', sujet: 'gares', mots: ['austerlitz', 'gare', 'orly', 'train'] },
    { page: 'taxi-gare-de-lyon-orly', sujet: 'gares', mots: ['gare de lyon', 'gare', 'orly', 'train'] },
    { page: 'taxi-ou-uber-aeroport', sujet: 'comparer', mots: ['uber', 'vtc', 'bolt', 'application'] },
    { page: 'taxi-ou-ligne-14-orly', sujet: 'comparer', mots: ['métro', 'ligne 14', 'bus', 'transports'] },
    { page: 'taxi-ou-rer-b-cdg', sujet: 'comparer', mots: ['rer', 'rer b', 'bus', 'transports', 'grève', 'travaux'] },
  ],
  en: [
    { page: 'en/paris-airport-taxi-fares', sujet: 'fares', mots: ['fare', 'fares', 'price', 'cost'] },
    { page: 'en/cdg-airport-taxi', sujet: 'cdg', mots: ['cdg', 'roissy', 'charles de gaulle'] },
    { page: 'en/orly-airport-taxi', sujet: 'orly', mots: ['orly'] },
  ],
};

const SUJETS = {
  fr: [
    { id: 'tarifs', label: 'Tarifs et réservation' },
    { id: 'cdg', label: 'Aéroport CDG' },
    { id: 'orly', label: 'Aéroport d’Orly' },
    { id: 'gares', label: 'Gares parisiennes et Orly' },
    { id: 'comparer', label: 'Taxi, Uber ou transports' },
  ],
  en: [
    { id: 'fares', label: 'Fares' },
    { id: 'cdg', label: 'CDG airport' },
    { id: 'orly', label: 'Orly airport' },
  ],
};

const LIBELLES = {
  fr: {
    lire: 'Lire la page',
    sortie: { label: 'Réserver', href: '/reservation/', icone: 'calendrier' },
    contacts: [
      { label: 'WhatsApp', href: `${WHATSAPP}?text=${encodeURIComponent('Bonjour, je souhaite réserver un taxi.')}` },
      { label: 'Appeler', href: TELEPHONE },
    ],
    relance: 'Pour une réponse directe, écrivez-nous sur WhatsApp ou appelez-nous.',
    textes: { sousTitre: 'Réponses préparées par toAirport.' },
  },
  en: {
    lire: 'Read the page',
    // Pas de page de réservation en anglais : la réservation passe par WhatsApp.
    sortie: { label: 'Book on WhatsApp', href: `${WHATSAPP}?text=${encodeURIComponent('Hello, I would like to book a taxi.')}` },
    contacts: [{ label: 'Call', href: TELEPHONE }],
    relance: 'For a direct answer, message us on WhatsApp or call us.',
    relanceContacts: [
      { label: 'WhatsApp', href: `${WHATSAPP}?text=${encodeURIComponent('Hello, I would like to book a taxi.')}` },
      { label: 'Call', href: TELEPHONE },
    ],
    textes: {
      bouton: 'A question?',
      titre: 'Frequent questions',
      sousTitre: 'Answers prepared by toAirport.',
      accueil: 'Hello. Pick a topic or type your question.',
      choisirQuestion: 'Questions on this topic:',
      questionsProches: 'Related questions:',
      aucuneReponse: 'No prepared answer matches this question.',
      autresSujets: 'Other topics',
      suite: 'Another question?',
      enSavoirPlus: 'Learn more',
      champ: 'Type a question',
      envoyer: 'Send',
      ouvrir: 'Open frequent questions',
      fermer: 'Close',
    },
  },
};

export function fichierDe(page) {
  return path.join(RACINE, page, 'index.html');
}

/** Les questions du bloc FAQPage d'une page, dans l'ordre. */
export function faqDe(html) {
  const questions = [];
  for (const bloc of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let donnees;
    try { donnees = JSON.parse(bloc[1]); } catch { continue; }
    for (const noeud of [].concat(donnees, donnees['@graph'] ?? [])) {
      if (noeud?.['@type'] !== 'FAQPage') continue;
      for (const q of noeud.mainEntity) questions.push({ question: q.name, reponse: q.acceptedAnswer.text });
    }
  }
  return questions;
}

export function construireConfig(langue) {
  const l = LIBELLES[langue];
  const vues = new Set();
  const questions = [];
  for (const { page, sujet, mots } of PAGES[langue]) {
    faqDe(readFileSync(fichierDe(page), 'utf8')).forEach((q, rang) => {
      if (vues.has(q.question)) return;
      vues.add(q.question);
      questions.push({
        id: `${page.replace(/\//g, '-')}-${rang + 1}`,
        categorie: sujet,
        question: q.question,
        reponse: q.reponse,
        motsCles: mots,
        liens: [{ label: l.lire, href: `/${page}/` }],
      });
    });
  }
  return {
    categories: SUJETS[langue],
    questions,
    sortie: l.sortie,
    contacts: l.contacts,
    relance: { apres: 3, texte: l.relance, contacts: l.relanceContacts ?? l.contacts },
    textes: l.textes,
    theme: {
      accent: '#c9a96e',
      surAccent: '#0a0a0b',
      fond: '#111114',
      carte: '#16161a',
      texte: '#f5f4f0',
      ombre: '#000000',
      lien: '#e2c48a',
      rayon: 2,
      police: "'DM Sans', sans-serif",
      policeTitre: "'Cormorant Garamond', Georgia, serif",
    },
    // À gauche : le bouton WhatsApp (.wa-float) occupe le coin droit.
    position: { cote: 'gauche', bas: 24, basMobile: 16, seuilMobile: 640 },
  };
}

export const SORTIES = { fr: path.join(RACINE, 'chatbot.json'), en: path.join(RACINE, 'en', 'chatbot.json') };
export const serialiser = (config) => `${JSON.stringify(config, null, 1)}\n`;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const langue of ['fr', 'en']) {
    const config = construireConfig(langue);
    writeFileSync(SORTIES[langue], serialiser(config));
    console.log(`${path.relative(RACINE, SORTIES[langue])} : ${config.questions.length} questions`);
  }
}

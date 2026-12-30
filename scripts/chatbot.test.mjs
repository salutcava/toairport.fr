import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { PAGES, RACINE, SORTIES, construireConfig, faqDe, fichierDe, serialiser } from './chatbot.mjs';

const configs = { fr: construireConfig('fr'), en: construireConfig('en') };

/** Toutes les pages du site : index.html de la racine, d'un dossier, ou d'un dossier de en/. */
function pagesDuSite() {
  const dossiers = (base) => readdirSync(path.join(RACINE, base), { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(path.join(RACINE, base, d.name, 'index.html')))
    .map((d) => path.join(base, d.name));
  return ['', ...dossiers('.'), ...dossiers('en')].map((d) => path.normalize(d || '.'));
}

test('chatbot.json et en/chatbot.json sont à jour avec les pages (sinon : npm run chatbot)', () => {
  for (const langue of ['fr', 'en']) {
    assert.equal(readFileSync(SORTIES[langue], 'utf8'), serialiser(configs[langue]), langue);
  }
});

test('chaque page qui porte une FAQ est déclarée dans PAGES, dans sa langue', () => {
  const declarees = { fr: PAGES.fr.map((p) => p.page), en: PAGES.en.map((p) => p.page) };
  for (const page of pagesDuSite()) {
    const html = readFileSync(path.join(RACINE, page, 'index.html'), 'utf8');
    if (faqDe(html).length === 0) continue;
    const langue = page.startsWith('en') ? 'en' : 'fr';
    assert.ok(declarees[langue].includes(page), `${page} : FAQ absente du chatbot`);
  }
  for (const langue of ['fr', 'en']) for (const page of declarees[langue]) assert.ok(existsSync(fichierDe(page)), page);
});

test('le chatbot ne contient que des questions et réponses déjà publiées, sans doublon d’intitulé', () => {
  for (const langue of ['fr', 'en']) {
    const publiees = new Map();
    for (const { page } of PAGES[langue]) {
      for (const q of faqDe(readFileSync(fichierDe(page), 'utf8'))) {
        if (!publiees.has(q.question)) publiees.set(q.question, new Set());
        publiees.get(q.question).add(q.reponse);
      }
    }
    const config = configs[langue];
    assert.equal(config.questions.length, publiees.size, langue);
    assert.equal(new Set(config.questions.map((q) => q.id)).size, config.questions.length);
    for (const q of config.questions) assert.ok(publiees.get(q.question)?.has(q.reponse), q.id);
    for (const c of config.categories) assert.ok(config.questions.some((q) => q.categorie === c.id), c.id);
  }
});

test('les liens restent sur le site, hormis le téléphone et WhatsApp déjà publiés', () => {
  const accueil = readFileSync(path.join(RACINE, 'index.html'), 'utf8');
  for (const langue of ['fr', 'en']) {
    const config = configs[langue];
    for (const q of config.questions) for (const l of q.liens) assert.ok(existsSync(path.join(RACINE, l.href, 'index.html')), l.href);
    for (const c of [config.sortie, ...config.contacts, ...config.relance.contacts]) {
      const depart = c.href.split('?')[0];
      assert.ok(depart.startsWith('/') ? existsSync(path.join(RACINE, depart, 'index.html')) : accueil.includes(depart), c.href);
    }
    assert.doesNotMatch(JSON.stringify(config), /VTC/);
  }
});

test('chaque page charge le widget avec la configuration de sa langue', () => {
  for (const page of pagesDuSite()) {
    const html = readFileSync(path.join(RACINE, page, 'index.html'), 'utf8');
    const config = page.startsWith('en') ? '/en/chatbot.json' : '/chatbot.json';
    assert.ok(html.includes(`<script src="/assets/chatbot.js" data-config="${config}" defer></script>`), page);
  }
  assert.match(readFileSync(path.join(RACINE, 'assets/chatbot.js'), 'utf8'), /^\/\* chatbot \d+\.\d+\.\d+/);
});

test("chaque page porte une seule balise de mesure d'audience", () => {
  for (const page of pagesDuSite()) {
    const html = readFileSync(path.join(RACINE, page, 'index.html'), 'utf8');
    assert.equal(html.split('https://stats.olivierlam.fr/script.js').length - 1, 1, page);
  }
});

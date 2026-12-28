/* chatbot 0.6.0 - questions et réponses prédéfinies, sans IA */
(()=>{var we={bouton:"Une question ?",titre:"Questions fréquentes",sousTitre:"Réponses préparées à l'avance.",accueil:"Bonjour. Choisissez un sujet ou écrivez votre question.",choisirQuestion:"Questions sur ce sujet :",questionsProches:"Questions proches :",aucuneReponse:"Aucune réponse préparée ne correspond à cette question.",autresSujets:"Autres sujets",suite:"Autre question ?",enSavoirPlus:"En savoir plus",champ:"Écrire une question",envoyer:"Envoyer",ouvrir:"Ouvrir les questions fréquentes",fermer:"Fermer"},Y="Pour une réponse directe, écrivez-nous.",Ee={accent:"#1f4fd8",surAccent:"#ffffff",fond:"#f4f4f1",carte:"#ffffff",texte:"#1c1c1a",ombre:"",lien:"",rayon:12,police:"",policeTitre:""},Se={cote:"droite",bas:24,basMobile:24,seuilMobile:768},re=/^(#[0-9a-f]{3,8}|(rgb|hsl)a?\([0-9a-z%.,/\s-]+\))$/i,Ae=/^[\w\s"',()-]*$/;function Q(e){return typeof e!="string"||e===""?!1:/^(\/(?!\/)|#|\?)/.test(e)?!0:/^(https?:\/\/|tel:|mailto:|sms:)/i.test(e)}function w(e){return typeof e=="string"&&e.trim()!==""}function ne(e){let t=[];if(!e||typeof e!="object")throw new Error("Configuration absente ou illisible.");let o=Array.isArray(e.categories)?e.categories:[],i=new Set;o.forEach((r,p)=>{!w(r?.id)||!w(r?.label)?t.push(`categories[${p}] : id et label obligatoires.`):i.has(r.id)?t.push(`categories[${p}] : id « ${r.id} » en double.`):i.add(r.id)});let a=Array.isArray(e.questions)?e.questions:[];a.length===0&&t.push("questions : au moins une question est obligatoire.");let s=new Set;if(a.forEach((r,p)=>{let d=`questions[${p}]`;if(!w(r?.id))return t.push(`${d} : id obligatoire.`);s.has(r.id)&&t.push(`${d} : id « ${r.id} » en double.`),s.add(r.id),w(r.question)||t.push(`${d} : question obligatoire.`),w(r.reponse)||t.push(`${d} : reponse obligatoire.`),r.categorie!==void 0&&!i.has(r.categorie)&&t.push(`${d} : categorie « ${r.categorie} » inconnue.`),r.groupe!==void 0&&!w(r.groupe)&&t.push(`${d} : groupe, texte non vide.`);for(let v of r.liens??[])(!w(v?.label)||!Q(v?.href))&&t.push(`${d} : lien refusé (${v?.href}).`)}),a.forEach((r,p)=>{for(let d of r?.suites??[])s.has(d)||t.push(`questions[${p}] : suite « ${d} » inconnue.`)}),o.length>0){a.forEach((r,p)=>{r&&r.categorie===void 0&&t.push(`questions[${p}] : categorie obligatoire quand des catégories existent.`)});for(let r of o)r?.id&&!a.some(p=>p?.categorie===r.id)&&t.push(`categorie « ${r.id} » : aucune question.`)}let x=[];e.sortie&&x.push(["sortie",e.sortie]),(e.contacts??[]).forEach((r,p)=>x.push([`contacts[${p}]`,r]));for(let[r,p]of x)(!w(p?.label)||!Q(p?.href))&&t.push(`${r} : label et lien valide obligatoires.`);let m=null;if(e.relance){let r=e.relance.apres??3;Number.isInteger(r)&&r>=1&&r<=20||t.push("relance.apres : entier entre 1 et 20."),e.relance.texte!==void 0&&!w(e.relance.texte)&&t.push("relance.texte : texte non vide.");let p=Array.isArray(e.relance.contacts)?e.relance.contacts:[];p.length===0&&t.push("relance.contacts : au moins un contact."),p.forEach((d,v)=>{(!w(d?.label)||!Q(d?.href))&&t.push(`relance.contacts[${v}] : label et lien valide obligatoires.`)}),m={apres:r,texte:e.relance.texte??Y,contacts:p.map(d=>({label:d?.label,href:d?.href}))}}let f={...Ee,...e.theme??{}};for(let r of["accent","surAccent","fond","carte","texte"])re.test(f[r])||t.push(`theme.${r} : couleur refusée (${f[r]}).`);for(let r of["ombre","lien"])f[r]!==""&&!re.test(f[r])&&t.push(`theme.${r} : couleur refusée (${f[r]}).`);for(let r of["police","policeTitre"])(typeof f[r]!="string"||!Ae.test(f[r]))&&t.push(`theme.${r} : police refusée.`);Number.isFinite(f.rayon)&&f.rayon>=0&&f.rayon<=32||t.push("theme.rayon : nombre entre 0 et 32.");let h={...Se,...e.position??{}};["droite","gauche"].includes(h.cote)||t.push("position.cote : « droite » ou « gauche ».");for(let r of["bas","basMobile","seuilMobile"])Number.isFinite(h[r])&&h[r]>=0||t.push(`position.${r} : nombre positif.`);if(t.length>0)throw new Error(`Configuration du chatbot refusée :
- ${t.join(`
- `)}`);return{categories:o.map(r=>({id:r.id,label:r.label})),questions:a.map(r=>({id:r.id,categorie:r.categorie,groupe:r.groupe??"",question:r.question,reponse:r.reponse,liens:(r.liens??[]).map(p=>({href:p.href,label:p.label})),suites:[...r.suites??[]],motsCles:[...r.motsCles??[]]})),sortie:e.sortie?{label:e.sortie.label,href:e.sortie.href}:null,contacts:(e.contacts??[]).map(r=>({label:r.label,href:r.href})),relance:m,textes:{...we,...e.textes??{}},theme:f,position:h}}var ke=new Set("a ai au aux avec ce ces cet cette c ca d dans de des du elle en es est et eu il ils j je l la le les leur lui m ma mais me mes moi mon n ne nos notre nous on ou par pas pour qu que quel quelle quelles quels qui s sa se ses si son sur t ta te tes toi ton tu un une vos votre vous y bonjour bonsoir salut merci svp stp est-ce peut peux pouvez puis faire fait faut avoir etre suis sommes etes sont ai as avez ont veux voudrais voulez aimerais savoir comment quand quoi ou y a-t-il".split(/\s+/)),N={motsCles:4,question:3,reponse:1},Ce=new Set("contact contacter joindre mail email courriel telephone tel numero appeler appel rappeler whatsapp sms humain conseiller interlocuteur ecrire parler".split(" ").map(e=>oe(e)));function Me(e){return String(e??"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/œ/g,"oe").replace(/[^a-z0-9]+/g," ").trim()}function $e(e){return oe(e)}function oe(e){return e.length>4&&/(s|x)$/.test(e)&&(e=e.slice(0,-1)),e.length>4&&e.endsWith("e")&&(e=e.slice(0,-1)),e}function B(e){return Me(e).split(" ").filter(t=>t.length>1&&!ke.has(t)).map($e)}function ae(e){let t=B(e),o=t.filter(i=>!Ce.has(i));return{contact:o.length<t.length,reste:o.join(" ")}}function Te(e,t){if(Math.abs(e.length-t.length)>1)return!1;let o=0;for(;o<e.length&&o<t.length&&e[o]===t[o];)o++;let i=e.length-1,a=t.length-1;for(;i>=o&&a>=o&&e[i]===t[a];)i--,a--;return i-o+1<=1&&a-o+1<=1}function ze(e,t){if(e===t)return 1;let o=Math.min(e.length,t.length);return o>=4&&(t.startsWith(e)||e.startsWith(t))?.7:o>=4&&Te(e,t)?.5:0}function ie(e){let t=e.map(a=>{let s=new Map,x=(m,f)=>{for(let h of B(m))(s.get(h)??0)<f&&s.set(h,f)};return x(a.reponse,N.reponse),x(a.question,N.question),x((a.motsCles??[]).join(" "),N.motsCles),{id:a.id,mots:s}}),o=new Map;for(let a of t)for(let s of a.mots.keys())o.set(s,(o.get(s)??0)+1);let i=new Map;for(let[a,s]of o)i.set(a,Math.log(1+t.length/s)/Math.log(1+t.length));return{fiches:t,rarete:i}}function se(e,t,{maximum:o=3,plancherRelatif:i=.45}={}){let a=[...new Set(B(t))];if(a.length===0)return[];let s=[];for(let m of e.fiches){let f=0,h=0,r=0;for(let p of a){let d=0;for(let[v,b]of m.mots){let y=ze(p,v);if(y===0)continue;let T=y*b*(e.rarete.get(v)??0);T>d&&(d=T),b>r&&(r=b)}f+=d,d>0&&h++}f>0&&s.push({id:m.id,score:f,couverture:h/a.length,franc:r>=N.question})}if(s.sort((m,f)=>f.score-m.score),s.length===0)return[];let x=s[0].score*i;return s.filter(m=>m.score>=x).slice(0,o)}var H=`
:host {
  all: initial;
  position: fixed;
  z-index: 2147483000;
  bottom: var(--cm-bas, 24px);
  right: 20px;
  left: auto;
  display: flex;
  justify-content: flex-end;
  pointer-events: none;
  font-family: var(--cm-police, system-ui, sans-serif);
  font-size: 15px;
  line-height: 1.5;
  color: var(--cm-texte);
  -webkit-font-smoothing: antialiased;
  --cm-trait: color-mix(in srgb, var(--cm-texte) 14%, transparent);
  --cm-ombre-contact: 0 1px 2px color-mix(in srgb, var(--cm-ombre, var(--cm-texte)) 28%, transparent);
  --cm-ombre-haute: 0 28px 64px -18px color-mix(in srgb, var(--cm-ombre, var(--cm-texte)) 48%, transparent);
  --cm-accent-fonce: color-mix(in srgb, var(--cm-accent) 74%, #000);
}
:host([data-cote="gauche"]) { right: auto; left: 20px; justify-content: flex-start; }
/* Le site hôte masque le widget en posant l'attribut hidden sur son élément. */
:host([hidden]) { display: none; }

*, *::before, *::after { box-sizing: border-box; }
[hidden] { display: none !important; }
button, input { font: inherit; color: inherit; }
button { cursor: pointer; }
:focus-visible { outline: 2px solid var(--cm-accent); outline-offset: 2px; }

/* --- Bouton d'ouverture --- */
.bouton {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 18px 12px 14px;
  border: 0;
  /* Une pilule, sauf sur un site sans arrondi (rayon 0) : le bouton reste carré. */
  border-radius: calc(var(--cm-rayon) * 99);
  color: var(--cm-sur-accent);
  font-weight: 600;
  background:
    linear-gradient(180deg, color-mix(in srgb, #fff 16%, transparent), transparent 55%),
    linear-gradient(160deg, var(--cm-accent), var(--cm-accent-fonce));
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, #fff 28%, transparent),
    var(--cm-ombre-contact),
    0 16px 36px -12px color-mix(in srgb, var(--cm-accent-fonce) 70%, transparent);
  transition: transform .18s ease, box-shadow .18s ease;
}
.bouton:hover { transform: translateY(-2px); }
.bouton:active { transform: translateY(0); }
.bouton:focus-visible { outline-color: var(--cm-texte); }
.bouton svg { width: 22px; height: 22px; flex: none; }

/* --- Panneau --- */
.panneau {
  pointer-events: auto;
  display: flex;
  flex-direction: column;
  width: 384px;
  max-width: calc(100vw - 40px);
  height: min(640px, calc(100vh - var(--cm-bas, 24px) - 24px));
  height: min(640px, calc(100dvh - var(--cm-bas, 24px) - 24px));
  overflow: hidden;
  border: 1px solid var(--cm-trait);
  border-radius: calc(var(--cm-rayon) + 4px);
  background: var(--cm-fond);
  box-shadow: var(--cm-ombre-contact), var(--cm-ombre-haute);
  transform-origin: bottom right;
  animation: cm-ouvrir .22s cubic-bezier(.2, .8, .2, 1);
}
:host([data-cote="gauche"]) .panneau { transform-origin: bottom left; }
@keyframes cm-ouvrir {
  from { opacity: 0; transform: translateY(12px) scale(.97); }
  to { opacity: 1; transform: none; }
}

.entete {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px 14px 16px 18px;
  color: var(--cm-sur-accent);
  background:
    repeating-linear-gradient(135deg, color-mix(in srgb, #fff 7%, transparent) 0 1px, transparent 1px 9px),
    radial-gradient(120% 140% at 100% 0%, color-mix(in srgb, #fff 20%, transparent), transparent 60%),
    linear-gradient(160deg, var(--cm-accent), var(--cm-accent-fonce));
  box-shadow: 0 1px 0 color-mix(in srgb, #000 22%, transparent), 0 10px 18px -12px color-mix(in srgb, #000 55%, transparent);
  z-index: 1;
}
.entete-textes { flex: 1; min-width: 0; }
.titre {
  margin: 0;
  font-family: var(--cm-police-titre, inherit);
  font-size: 18px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.01em;
}
.sous-titre { margin: 3px 0 0; font-size: 13px; opacity: .82; }
.fermer {
  flex: none;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 0;
  border-radius: calc(var(--cm-rayon) * 99);
  color: inherit;
  background: color-mix(in srgb, #000 18%, transparent);
  transition: background .15s ease;
}
.fermer:hover { background: color-mix(in srgb, #000 34%, transparent); }
.fermer:focus-visible { outline-color: var(--cm-sur-accent); }
.fermer svg { width: 16px; height: 16px; }

/* --- Fil des échanges --- */
.fil {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 18px 14px 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  outline: none;
  background:
    radial-gradient(color-mix(in srgb, var(--cm-texte) 9%, transparent) 1px, transparent 1.4px) 0 0 / 14px 14px,
    var(--cm-fond);
  scrollbar-width: thin;
}
.fil > * { animation: cm-arriver .2s ease both; }
@keyframes cm-arriver {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
}

.bulle {
  max-width: 88%;
  padding: 10px 13px;
  border-radius: var(--cm-rayon);
  overflow-wrap: anywhere;
}
.bulle p { margin: 0; }
.bulle p + p { margin-top: 8px; }
.bulle.bot {
  align-self: flex-start;
  border: 1px solid var(--cm-trait);
  border-bottom-left-radius: 2px;
  background: var(--cm-carte);
  box-shadow: var(--cm-ombre-contact), 0 10px 22px -16px color-mix(in srgb, var(--cm-ombre, var(--cm-texte)) 50%, transparent);
}
/* La bulle du visiteur est une teinte, jamais un aplat : l'aplat d'accent
   est réservé à l'action principale du pied, qui ne doit pas passer pour un message. */
.bulle.moi {
  align-self: flex-end;
  border: 1px solid color-mix(in srgb, var(--cm-accent) 38%, transparent);
  border-bottom-right-radius: 2px;
  font-weight: 500;
  background:
    linear-gradient(160deg, color-mix(in srgb, var(--cm-accent) 20%, var(--cm-carte)), color-mix(in srgb, var(--cm-accent) 11%, var(--cm-carte)));
  box-shadow: var(--cm-ombre-contact);
}

.bulle.relance {
  max-width: 100%;
  align-self: stretch;
  border-left: 3px solid var(--cm-accent);
  background:
    linear-gradient(120deg, color-mix(in srgb, var(--cm-accent) 9%, transparent), transparent 70%),
    var(--cm-carte);
}
.bulle.relance .actions { margin-top: 10px; }
.bulle.relance .action { border-color: color-mix(in srgb, var(--cm-accent) 55%, transparent); background: var(--cm-carte); }
.bulle.relance .action:hover { border-color: var(--cm-accent); }

.liens {
  margin: 10px 0 0;
  padding: 9px 0 0;
  border-top: 1px dashed var(--cm-trait);
  list-style: none;
  display: grid;
  gap: 4px;
  font-size: 14px;
}
.liens-titre {
  margin: 0 0 2px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .08em;
  text-transform: uppercase;
  opacity: .6;
}
.liens a {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  color: var(--cm-lien, var(--cm-accent-fonce));
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, var(--cm-accent) 40%, transparent);
  text-underline-offset: 3px;
}
.liens a:hover { text-decoration-color: currentColor; }
.liens a::before { content: "\\2192"; text-decoration: none; }

.choix {
  align-self: stretch;
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin: 2px 0 4px;
}
.choix-titre { flex-basis: 100%; margin: 0; font-size: 13px; opacity: .7; }
.puce {
  padding: 8px 12px;
  border: 1px solid color-mix(in srgb, var(--cm-accent) 42%, transparent);
  border-radius: calc(var(--cm-rayon) + 2px);
  text-align: left;
  font-size: 14px;
  line-height: 1.35;
  background: var(--cm-carte);
  box-shadow: var(--cm-ombre-contact);
  transition: background .15s ease, color .15s ease, transform .15s ease, border-color .15s ease;
}
.puce:hover {
  color: var(--cm-sur-accent);
  border-color: var(--cm-accent);
  background: var(--cm-accent);
  transform: translateY(-1px);
}
/* Un groupe ouvre une liste : le chevron le distingue d'une question. */
.puce.groupe { position: relative; padding-right: 34px; font-weight: 600; }
.puce.groupe::after {
  content: "";
  position: absolute;
  top: 50%;
  right: 15px;
  width: 6px;
  height: 6px;
  border-top: 2px solid currentColor;
  border-right: 2px solid currentColor;
  opacity: .6;
  transform: translateY(-50%) rotate(45deg);
}
.puce.discrete {
  border-style: dashed;
  border-color: var(--cm-trait);
  background: transparent;
  box-shadow: none;
  opacity: .85;
}
.puce.discrete:hover { color: inherit; background: var(--cm-carte); border-color: var(--cm-texte); }

/* --- Pied : actions et saisie --- */
.pied {
  padding: 10px 12px 12px;
  border-top: 1px solid var(--cm-trait);
  background: var(--cm-carte);
  box-shadow: 0 -10px 18px -16px color-mix(in srgb, var(--cm-ombre, var(--cm-texte)) 45%, transparent);
  display: grid;
  gap: 9px;
  z-index: 1;
}
.actions { display: flex; flex-wrap: wrap; gap: 7px; }
.action {
  flex: 1 1 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 9px 12px;
  border: 1px solid var(--cm-trait);
  border-radius: var(--cm-rayon);
  color: inherit;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  background: var(--cm-fond);
  transition: border-color .15s ease, transform .15s ease;
}
.action:hover { border-color: var(--cm-texte); transform: translateY(-1px); }
/* L'action principale occupe sa ligne : les contacts se partagent la suivante. */
.action.principale {
  flex-basis: 100%;
  border-color: transparent;
  color: var(--cm-sur-accent);
  background:
    linear-gradient(180deg, color-mix(in srgb, #fff 14%, transparent), transparent 60%),
    linear-gradient(160deg, var(--cm-accent), var(--cm-accent-fonce));
  box-shadow: var(--cm-ombre-contact), 0 10px 20px -12px color-mix(in srgb, var(--cm-accent-fonce) 80%, transparent);
}
/* Chaque action porte l'icône de sa destination. L'icône d'un contact prend
   l'accent ; WhatsApp garde son vert, reconnu avant d'être lu. */
.action svg { flex: none; width: 17px; height: 17px; color: var(--cm-accent); }
.action.principale svg { color: inherit; }
.action.whatsapp {
  border-color: color-mix(in srgb, #25d366 60%, var(--cm-trait));
  background: color-mix(in srgb, #25d366 11%, var(--cm-fond));
}
.action.whatsapp svg { color: color-mix(in srgb, #25d366 78%, var(--cm-texte)); }
.action.whatsapp:hover { border-color: #25d366; }
.saisie { display: flex; gap: 7px; }
.champ {
  flex: 1;
  min-width: 0;
  padding: 9px 12px;
  border: 1px solid var(--cm-trait);
  border-radius: var(--cm-rayon);
  font-size: 16px;
  background: var(--cm-fond);
  box-shadow: inset 0 1px 2px color-mix(in srgb, var(--cm-ombre, var(--cm-texte)) 12%, transparent);
}
.champ::placeholder { color: color-mix(in srgb, var(--cm-texte) 55%, transparent); }
.champ:focus { outline: 2px solid var(--cm-accent); outline-offset: 0; border-color: transparent; }
.envoyer {
  flex: none;
  display: grid;
  place-items: center;
  width: 44px;
  border: 1px solid var(--cm-trait);
  border-radius: var(--cm-rayon);
  background: var(--cm-fond);
  transition: background .15s ease, color .15s ease;
}
.envoyer:hover { color: var(--cm-sur-accent); background: var(--cm-accent); }
.envoyer svg { width: 18px; height: 18px; }

/* --- Petits écrans : le panneau prend la largeur --- */
@media (max-width: 520px) {
  :host, :host([data-cote="gauche"]) { right: 8px; left: 8px; }
  .panneau {
    width: 100%;
    max-width: none;
    height: min(640px, calc(100vh - var(--cm-bas, 24px) - 12px));
    height: min(640px, calc(100dvh - var(--cm-bas, 24px) - 12px));
  }
}

@media (prefers-reduced-motion: reduce) {
  .panneau, .fil > * { animation: none; }
  .bouton, .puce, .action { transition: none; }
}
`;var ce="http://www.w3.org/2000/svg",le="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z",Le={bulle:["M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z","M9.8 7.6a2.3 2.3 0 1 1 3.3 2.1c-.7.4-1.1.8-1.1 1.6","M12 13.6v.1"],croix:["M6 6l12 12","M18 6L6 18"],envoi:["M5 12h14","M13 6l6 6-6 6"],formulaire:["M7 3h7l5 5v13H7z","M14 3v5h5","M10 13h6","M10 17h4"],telephone:[le],mail:["M3.5 6h17v12h-17z","M3.5 7l8.5 6.5L20.5 7"],whatsapp:["M7.9 20A9 9 0 1 0 4 16.1L2 22z",[le,{transform:"translate(7.1 6.3) scale(.42)",fill:"currentColor",stroke:"none"}]]};function je(e){return/^tel:/i.test(e)?"telephone":/^mailto:/i.test(e)?"mail":/^https?:\/\/((api|web|chat)\.)?(wa\.me|whatsapp\.com)\//i.test(e)?"whatsapp":"formulaire"}function D(e){let t=document.createElementNS(ce,"svg");t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width","2"),t.setAttribute("stroke-linecap","round"),t.setAttribute("stroke-linejoin","round"),t.setAttribute("aria-hidden","true");for(let o of Le[e]){let[i,a={}]=typeof o=="string"?[o]:o,s=document.createElementNS(ce,"path");s.setAttribute("d",i);for(let[x,m]of Object.entries(a))s.setAttribute(x,m);t.append(s)}return t}function u(e,t={},o=[]){let i=document.createElement(e);for(let[a,s]of Object.entries(t))s==null||s===!1||(a==="classe"?i.className=s:a==="texte"?i.textContent=s:a==="clic"?i.addEventListener("click",s):i.setAttribute(a,s===!0?"":s));return i.append(...o),i}function pe(e,t){let o=/^https?:\/\//i.test(e.href);return u("a",{classe:t,href:e.href,texte:e.label,target:o?"_blank":void 0,rel:o?"noopener noreferrer":void 0})}function W(e,t=""){let o=je(e.href),i=pe(e,`action ${o} ${t}`.trim());return i.textContent="",i.append(D(o),u("span",{texte:e.label})),i}function ue(e){let{textes:t,theme:o,position:i}=e,a=new Map(e.questions.map(n=>[n.id,n])),s=ie(e.questions),x=new Set,m=0,f=!1,h=u("div",{"data-chatbot":!0,"data-cote":i.cote}),r=h.attachShadow({mode:"open"});if("adoptedStyleSheets"in r&&typeof CSSStyleSheet.prototype.replaceSync=="function"){let n=new CSSStyleSheet;n.replaceSync(H),r.adoptedStyleSheets=[n]}else r.append(u("style",{texte:H}));let p={"--cm-accent":o.accent,"--cm-sur-accent":o.surAccent,"--cm-fond":o.fond,"--cm-carte":o.carte,"--cm-texte":o.texte,"--cm-rayon":`${o.rayon}px`,"--cm-police":o.police||getComputedStyle(document.body).fontFamily};o.policeTitre&&(p["--cm-police-titre"]=o.policeTitre),o.ombre&&(p["--cm-ombre"]=o.ombre),o.lien&&(p["--cm-lien"]=o.lien);for(let[n,l]of Object.entries(p))h.style.setProperty(n,l);let d=window.matchMedia(`(max-width: ${i.seuilMobile-1}px)`),v=()=>h.style.setProperty("--cm-bas",`${d.matches?i.basMobile:i.bas}px`);v(),d.addEventListener("change",v);let b=(n,l={})=>{document.dispatchEvent(new CustomEvent("chatbot:evenement",{detail:{type:n,...l}}))},y=u("button",{classe:"bouton",type:"button","aria-expanded":"false","aria-label":t.ouvrir},[D("bulle"),u("span",{texte:t.bouton})]),T=u("button",{classe:"fermer",type:"button","aria-label":t.fermer},[D("croix")]),A=u("div",{classe:"fil",role:"log","aria-live":"polite",tabindex:"-1"}),R=u("input",{classe:"champ",type:"text",name:"question",autocomplete:"off",enterkeyhint:"send",maxlength:"200",placeholder:t.champ,"aria-label":t.champ}),V=u("form",{classe:"saisie"},[R,u("button",{classe:"envoyer",type:"submit","aria-label":t.envoyer},[D("envoi")])]),q=u("div",{classe:"actions"});if(e.sortie){let n=W(e.sortie,"principale");n.addEventListener("click",()=>{b("sortie",{href:e.sortie.href}),/^\/?#/.test(e.sortie.href)&&O()}),q.append(n)}for(let n of e.contacts){let l=W(n);l.addEventListener("click",()=>b("contact",{href:n.href})),q.append(l)}let me=u("div",{classe:"pied"},[...q.childElementCount?[q]:[],V]),z=u("section",{classe:"panneau",role:"dialog","aria-label":t.titre,hidden:!0},[u("header",{classe:"entete"},[u("div",{classe:"entete-textes"},[u("h2",{classe:"titre",texte:t.titre}),t.sousTitre?u("p",{classe:"sous-titre",texte:t.sousTitre}):""]),T]),A,me]);r.append(z,y);let he=window.matchMedia("(prefers-reduced-motion: reduce)"),L=n=>{A.scrollTo({top:Math.max(0,n.offsetTop-A.offsetTop-12),behavior:he.matches?"auto":"smooth"})},j=()=>A.querySelectorAll(".choix").forEach(n=>n.remove());function S(n,l){let c=u("div",{classe:`bulle ${n}`});for(let g of String(l).split(/\n{2,}/))g.trim()&&c.append(u("p",{texte:g.trim()}));return A.append(c),c}function X(){m++,!(!e.relance||f||m<e.relance.apres)&&J("seuil")}let G=e.relance?.contacts??e.contacts;function J(n){f=!0,S("bot relance",e.relance?.texte??Y).append(u("div",{classe:"actions"},G.map(c=>{let g=W(c);return g.addEventListener("click",()=>b("contact",{href:c.href,depuis:"relance"})),g}))),b("relance",{echanges:m,raison:n})}function C(n,l){let c=u("div",{classe:"choix"},[n?u("p",{classe:"choix-titre",texte:n}):"",...l]);return A.append(c),c}let P=n=>u("button",{classe:"puce",type:"button",texte:n.question,clic:()=>Z(n)}),_=()=>u("button",{classe:"puce discrete",type:"button",texte:t.autresSujets,clic:()=>I(!0)}),U=new Map;for(let n of e.questions)U.set(n.question,(U.get(n.question)??0)+1);let xe=new Map(e.categories.map(n=>[n.id,n.label])),ge=n=>{let l=U.get(n.question)>1?n.groupe||xe.get(n.categorie):"",c=P(n);return l&&(c.textContent=`${n.question} (${l})`),c};function K(n){let l=[...new Set(n.filter(c=>c.groupe).map(c=>c.groupe))];return[...n.filter(c=>!c.groupe).map(P),...l.map(c=>u("button",{classe:"puce groupe",type:"button",texte:c,clic:()=>be(c,n)}))]}function be(n,l){j();let c=S("moi",n);C(t.choisirQuestion,[...l.filter(g=>g.groupe===n).map(P),_()]),L(c),b("groupe",{nom:n})}function I(n=!1){j();let l=e.categories.length>1?C("",e.categories.map(c=>u("button",{classe:"puce",type:"button",texte:c.label,clic:()=>ve(c)}))):C("",K(e.questions));n&&L(l)}function ve(n){j();let l=S("moi",n.label);C(t.choisirQuestion,[...K(e.questions.filter(c=>c.categorie===n.id)),_()]),L(l),b("categorie",{id:n.id})}function Z(n,{depuis:l="choix"}={}){j(),x.add(n.id);let c=l==="recherche"?null:S("moi",n.question),g=S("bot",n.reponse);n.liens.length>0&&g.append(u("div",{classe:"liens"},[u("p",{classe:"liens-titre",texte:t.enSavoirPlus}),...n.liens.map(E=>pe(E,""))])),X();let M=n.suites.map(E=>a.get(E)),k=e.questions.filter(E=>E.categorie===n.categorie&&E.groupe===n.groupe&&E.id!==n.id),$=(M.length>0?M:k).filter(E=>!x.has(E.id)).slice(0,3);C($.length>0?t.suite:"",[...$.map(P),_()]),L(c??g),b("question",{id:n.id,depuis:l})}function ye(n){j();let l=S("moi",n),c=ae(n),g=c.contact&&G.length>0,M=se(s,g?c.reste:n),k=M.map($=>a.get($.id));b("recherche",{texte:n,resultats:k.map($=>$.id)}),g&&J("demande"),k.length===0?(g||(S("bot",t.aucuneReponse),X()),I()):k.length===1&&M[0].couverture>=.5&&M[0].franc?Z(k[0],{depuis:"recherche"}):C(t.questionsProches,[...k.map(ge),_()]),L(l)}let ee=!1;function te(){z.hidden&&(ee||(ee=!0,S("bot",t.accueil),I()),z.hidden=!1,y.hidden=!0,y.setAttribute("aria-expanded","true"),A.focus({preventScroll:!0}),b("ouverture"))}function O(){z.hidden||(z.hidden=!0,y.hidden=!1,y.setAttribute("aria-expanded","false"),y.focus({preventScroll:!0}))}return y.addEventListener("click",te),T.addEventListener("click",O),r.addEventListener("keydown",n=>{n.key==="Escape"&&O()}),V.addEventListener("submit",n=>{n.preventDefault();let l=R.value.trim();l&&(R.value="",ye(l))}),document.querySelectorAll("[data-chatbot]").forEach(n=>n.remove()),document.body.append(h),{hote:h,ouvrir:te,fermer:O,demonter(){d.removeEventListener("change",v),h.remove()}}}var qe=document.currentScript,F=null;function fe(e){return F||(F=ue(ne(e)),F)}async function de(){let e=qe?.dataset.config;if(e)try{let t=await fetch(e,{credentials:"omit"});if(!t.ok)throw new Error(`${e} : réponse ${t.status}`);fe(await t.json())}catch(t){console.warn("[chatbot] widget non monté.",t)}}window.ClaudeModules=window.ClaudeModules??{};window.ClaudeModules.chatbot={monter:fe,version:"0.6.0"};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",de,{once:!0}):de();})();

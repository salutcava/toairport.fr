/* chatbot 0.8.0 - questions et réponses prédéfinies, sans IA */
(()=>{var _e={bouton:"Une question ?",titre:"Questions fréquentes",sousTitre:"Réponses préparées à l'avance.",accueil:"Bonjour. Choisissez un sujet ou écrivez votre question.",choisirQuestion:"Questions sur ce sujet :",questionsProches:"Questions proches :",aucuneReponse:"Aucune réponse préparée ne correspond à cette question.",autresSujets:"Autres sujets",suite:"Autre question ?",enSavoirPlus:"En savoir plus",champ:"Écrire une question",envoyer:"Envoyer",ouvrir:"Ouvrir les questions fréquentes",fermer:"Fermer",recommencer:"Recommencer"},fe=["formulaire","telephone","mail","whatsapp","compte","calendrier","depot","message"];function U(e){return{label:e?.label,href:e?.href,...e?.icone?{icone:e.icone}:{}}}function G(e){return e?.icone===void 0||fe.includes(e.icone)}var J=`icone parmi ${fe.join(", ")}.`,K="Pour une réponse directe, écrivez-nous.",Oe={accent:"#1f4fd8",surAccent:"#ffffff",fond:"#f4f4f1",carte:"#ffffff",texte:"#1c1c1a",ombre:"",lien:"",rayon:12,police:"",policeTitre:""},Ne={cote:"droite",bas:24,basMobile:24,seuilMobile:768},de=/^(#[0-9a-f]{3,8}|(rgb|hsl)a?\([0-9a-z%.,/\s-]+\))$/i,Re=/^[\w\s"',()-]*$/;function O(e){return typeof e!="string"||e===""?!1:/^(\/(?!\/)|#|\?)/.test(e)?!0:/^(https?:\/\/|tel:|mailto:|sms:)/i.test(e)}function v(e){return typeof e=="string"&&e.trim()!==""}function me(e){let t=[];if(!e||typeof e!="object")throw new Error("Configuration absente ou illisible.");let r=Array.isArray(e.categories)?e.categories:[],p=new Set;r.forEach((n,l)=>{!v(n?.id)||!v(n?.label)?t.push(`categories[${l}] : id et label obligatoires.`):p.has(n.id)?t.push(`categories[${l}] : id « ${n.id} » en double.`):p.add(n.id)});let c=Array.isArray(e.questions)?e.questions:[];c.length===0&&t.push("questions : au moins une question est obligatoire.");let u=new Set;if(c.forEach((n,l)=>{let h=`questions[${l}]`;if(!v(n?.id))return t.push(`${h} : id obligatoire.`);u.has(n.id)&&t.push(`${h} : id « ${n.id} » en double.`),u.add(n.id),v(n.question)||t.push(`${h} : question obligatoire.`),v(n.reponse)||t.push(`${h} : reponse obligatoire.`),n.categorie!==void 0&&!p.has(n.categorie)&&t.push(`${h} : categorie « ${n.categorie} » inconnue.`),n.groupe!==void 0&&!v(n.groupe)&&t.push(`${h} : groupe, texte non vide.`);for(let g of n.liens??[])(!v(g?.label)||!O(g?.href))&&t.push(`${h} : lien refusé (${g?.href}).`)}),c.forEach((n,l)=>{for(let h of n?.suites??[])u.has(h)||t.push(`questions[${l}] : suite « ${h} » inconnue.`)}),r.length>0){c.forEach((n,l)=>{n&&n.categorie===void 0&&t.push(`questions[${l}] : categorie obligatoire quand des catégories existent.`)});for(let n of r)n?.id&&!c.some(l=>l?.categorie===n.id)&&t.push(`categorie « ${n.id} » : aucune question.`)}let y=[];e.sortie&&y.push(["sortie",e.sortie]),(e.contacts??[]).forEach((n,l)=>y.push([`contacts[${l}]`,n]));for(let[n,l]of y)(!v(l?.label)||!O(l?.href))&&t.push(`${n} : label et lien valide obligatoires.`),G(l)||t.push(`${n} : ${J}`);let b=null;if(e.relance){let n=e.relance.apres??3;Number.isInteger(n)&&n>=1&&n<=20||t.push("relance.apres : entier entre 1 et 20."),e.relance.texte!==void 0&&!v(e.relance.texte)&&t.push("relance.texte : texte non vide.");let l=Array.isArray(e.relance.contacts)?e.relance.contacts:[];l.length===0&&t.push("relance.contacts : au moins un contact."),l.forEach((h,g)=>{(!v(h?.label)||!O(h?.href))&&t.push(`relance.contacts[${g}] : label et lien valide obligatoires.`),G(h)||t.push(`relance.contacts[${g}] : ${J}`)}),b={apres:n,texte:e.relance.texte??K,contacts:l.map(U)}}let s=e.parcours?Ie(e.parcours,t):null,i={...Oe,...e.theme??{}};for(let n of["accent","surAccent","fond","carte","texte"])de.test(i[n])||t.push(`theme.${n} : couleur refusée (${i[n]}).`);for(let n of["ombre","lien"])i[n]!==""&&!de.test(i[n])&&t.push(`theme.${n} : couleur refusée (${i[n]}).`);for(let n of["police","policeTitre"])(typeof i[n]!="string"||!Re.test(i[n]))&&t.push(`theme.${n} : police refusée.`);Number.isFinite(i.rayon)&&i.rayon>=0&&i.rayon<=32||t.push("theme.rayon : nombre entre 0 et 32.");let m={...Ne,...e.position??{}};["droite","gauche"].includes(m.cote)||t.push("position.cote : « droite » ou « gauche ».");for(let n of["bas","basMobile","seuilMobile"])Number.isFinite(m[n])&&m[n]>=0||t.push(`position.${n} : nombre positif.`);if(t.length>0)throw new Error(`Configuration du chatbot refusée :
- ${t.join(`
- `)}`);return{categories:r.map(n=>({id:n.id,label:n.label})),questions:c.map(n=>({id:n.id,categorie:n.categorie,groupe:n.groupe??"",question:n.question,reponse:n.reponse,liens:(n.liens??[]).map(l=>({href:l.href,label:l.label})),suites:[...n.suites??[]],motsCles:[...n.motsCles??[]]})),sortie:e.sortie?U(e.sortie):null,contacts:(e.contacts??[]).map(U),relance:b,parcours:s,textes:{..._e,...e.textes??{}},theme:i,position:m}}function Ie(e,t){let r=Array.isArray(e.etapes)?e.etapes:[],p=Array.isArray(e.resultats)?e.resultats:[];v(e.label)||t.push("parcours.label : texte obligatoire."),r.length===0&&t.push("parcours.etapes : au moins une étape.");let c=new Map,u=(s,i)=>{if(!v(s))return t.push(`${i} : id obligatoire.`);c.has(s)&&t.push(`${i} : id « ${s} » en double.`),c.set(s,i)};r.forEach((s,i)=>u(s?.id,`parcours.etapes[${i}]`)),p.forEach((s,i)=>u(s?.id,`parcours.resultats[${i}]`));let y=new Set(r.map(s=>s?.id));r.forEach((s,i)=>{let m=`parcours.etapes[${i}]`;v(s?.question)||t.push(`${m} : question obligatoire.`);let n=Array.isArray(s?.choix)?s.choix:[];n.length===0&&t.push(`${m} : au moins un choix.`),n.forEach((l,h)=>{v(l?.label)||t.push(`${m}.choix[${h}] : label obligatoire.`),c.has(l?.suite)||t.push(`${m}.choix[${h}] : suite « ${l?.suite} » inconnue.`),l?.note!==void 0&&!v(l.note)&&t.push(`${m}.choix[${h}] : note, texte non vide.`)})}),p.forEach((s,i)=>{let m=`parcours.resultats[${i}]`;v(s?.reponse)||t.push(`${m} : reponse obligatoire.`);for(let n of s?.actions??[])(!v(n?.label)||!O(String(n?.href??"").replace("{chemin}","x")))&&t.push(`${m} : action refusée (${n?.href}).`),G(n)||t.push(`${m} : ${J}`);for(let n of s?.liens??[])(!v(n?.label)||!O(n?.href))&&t.push(`${m} : lien refusé (${n?.href}).`)});let b=e.depart??r[0]?.id;return y.has(b)||t.push(`parcours.depart : étape « ${b} » inconnue.`),{label:e.label,depart:b,etapes:r.map(s=>({id:s.id,question:s.question,choix:(s.choix??[]).map(i=>({label:i.label,suite:i.suite,...i.note?{note:i.note}:{}}))})),resultats:p.map(s=>({id:s.id,reponse:s.reponse,actions:(s.actions??[]).map(U),liens:(s.liens??[]).map(i=>({label:i.label,href:i.href}))}))}}var Fe=new Set("a ai au aux avec ce ces cet cette c ca d dans de des du elle en es est et eu il ils j je l la le les leur lui m ma mais me mes moi mon n ne nos notre nous on ou par pas pour qu que quel quelle quelles quels qui s sa se ses si son sur t ta te tes toi ton tu un une vos votre vous y bonjour bonsoir salut merci svp stp est-ce peut peux pouvez puis faire fait faut avoir etre suis sommes etes sont ai as avez ont veux voudrais voulez aimerais savoir comment quand quoi ou y a-t-il".split(/\s+/)),D={motsCles:4,question:3,reponse:1},Ue=new Set("contact contacter joindre mail email courriel telephone tel numero appeler appel rappeler whatsapp sms humain conseiller interlocuteur ecrire parler".split(" ").map(e=>he(e)));function De(e){return String(e??"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/œ/g,"oe").replace(/[^a-z0-9]+/g," ").trim()}function Ye(e){return he(e)}function he(e){return e.length>4&&/(s|x)$/.test(e)&&(e=e.slice(0,-1)),e.length>4&&e.endsWith("e")&&(e=e.slice(0,-1)),e}function Z(e){return De(e).split(" ").filter(t=>t.length>1&&!Fe.has(t)).map(Ye)}function xe(e){let t=Z(e),r=t.filter(p=>!Ue.has(p));return{contact:r.length<t.length,reste:r.join(" ")}}function Qe(e,t){if(Math.abs(e.length-t.length)>1)return!1;let r=0;for(;r<e.length&&r<t.length&&e[r]===t[r];)r++;let p=e.length-1,c=t.length-1;for(;p>=r&&c>=r&&e[p]===t[c];)p--,c--;return p-r+1<=1&&c-r+1<=1}function He(e,t){if(e===t)return 1;let r=Math.min(e.length,t.length);return r>=4&&(t.startsWith(e)||e.startsWith(t))?.7:r>=4&&Qe(e,t)?.5:0}function ge(e){let t=e.map(c=>{let u=new Map,y=(b,s)=>{for(let i of Z(b))(u.get(i)??0)<s&&u.set(i,s)};return y(c.reponse,D.reponse),y(c.question,D.question),y((c.motsCles??[]).join(" "),D.motsCles),{id:c.id,mots:u}}),r=new Map;for(let c of t)for(let u of c.mots.keys())r.set(u,(r.get(u)??0)+1);let p=new Map;for(let[c,u]of r)p.set(c,Math.log(1+t.length/u)/Math.log(1+t.length));return{fiches:t,rarete:p}}function be(e,t,{maximum:r=3,plancherRelatif:p=.45}={}){let c=[...new Set(Z(t))];if(c.length===0)return[];let u=[];for(let b of e.fiches){let s=0,i=0,m=0;for(let n of c){let l=0;for(let[h,g]of b.mots){let $=He(n,h);if($===0)continue;let P=$*g*(e.rarete.get(h)??0);P>l&&(l=P),g>m&&(m=g)}s+=l,l>0&&i++}s>0&&u.push({id:b.id,score:s,couverture:i/c.length,franc:m>=D.question})}if(u.sort((b,s)=>s.score-b.score),u.length===0)return[];let y=u[0].score*p;return u.filter(b=>b.score>=y).slice(0,r)}var ee=`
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
/* L'entrée du parcours guidé : pleine largeur, en gras, une flèche à droite. */
.puce.parcours {
  flex-basis: 100%;
  position: relative;
  padding-right: 34px;
  font-weight: 700;
  border-width: 2px;
  border-color: var(--cm-accent);
}
.puce.parcours::after {
  content: "\\2192";
  position: absolute;
  top: 50%;
  right: 14px;
  transform: translateY(-50%);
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
`;var ve="http://www.w3.org/2000/svg",ye="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z",Ve={bulle:["M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z","M9.8 7.6a2.3 2.3 0 1 1 3.3 2.1c-.7.4-1.1.8-1.1 1.6","M12 13.6v.1"],croix:["M6 6l12 12","M18 6L6 18"],envoi:["M5 12h14","M13 6l6 6-6 6"],formulaire:["M7 3h7l5 5v13H7z","M14 3v5h5","M10 13h6","M10 17h4"],telephone:[ye],mail:["M3.5 6h17v12h-17z","M3.5 7l8.5 6.5L20.5 7"],compte:["M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z","M4.5 20.5c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5"],calendrier:["M4 6h16v14H4z","M4 10.5h16","M8 3v5","M16 3v5"],depot:["M12 16V4","M7 9l5-5 5 5","M4 16v4h16v-4"],message:["M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z","M8 7.8h8","M8 11.3h5"],whatsapp:["M7.9 20A9 9 0 1 0 4 16.1L2 22z",[ye,{transform:"translate(7.1 6.3) scale(.42)",fill:"currentColor",stroke:"none"}]]};function We(e){return/^tel:/i.test(e)?"telephone":/^mailto:/i.test(e)?"mail":/^https?:\/\/((api|web|chat)\.)?(wa\.me|whatsapp\.com)\//i.test(e)?"whatsapp":"formulaire"}function Q(e){let t=document.createElementNS(ve,"svg");t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width","2"),t.setAttribute("stroke-linecap","round"),t.setAttribute("stroke-linejoin","round"),t.setAttribute("aria-hidden","true");for(let r of Ve[e]){let[p,c={}]=typeof r=="string"?[r]:r,u=document.createElementNS(ve,"path");u.setAttribute("d",p);for(let[y,b]of Object.entries(c))u.setAttribute(y,b);t.append(u)}return t}function f(e,t={},r=[]){let p=document.createElement(e);for(let[c,u]of Object.entries(t))u==null||u===!1||(c==="classe"?p.className=u:c==="texte"?p.textContent=u:c==="clic"?p.addEventListener("click",u):p.setAttribute(c,u===!0?"":u));return p.append(...r),p}function te(e,t){let r=/^https?:\/\//i.test(e.href);return f("a",{classe:t,href:e.href,texte:e.label,target:r?"_blank":void 0,rel:r?"noopener noreferrer":void 0})}function Y(e,t=""){let r=e.icone??We(e.href),p=te(e,`action ${r} ${t}`.trim());return p.textContent="",p.append(Q(r),f("span",{texte:e.label})),p}function we(e){let{textes:t,theme:r,position:p}=e,c=new Map(e.questions.map(o=>[o.id,o])),u=ge(e.questions),y=new Set,b=0,s=!1,i=f("div",{"data-chatbot":!0,"data-cote":p.cote}),m=i.attachShadow({mode:"open"});if("adoptedStyleSheets"in m&&typeof CSSStyleSheet.prototype.replaceSync=="function"){let o=new CSSStyleSheet;o.replaceSync(ee),m.adoptedStyleSheets=[o]}else m.append(f("style",{texte:ee}));let n={"--cm-accent":r.accent,"--cm-sur-accent":r.surAccent,"--cm-fond":r.fond,"--cm-carte":r.carte,"--cm-texte":r.texte,"--cm-rayon":`${r.rayon}px`,"--cm-police":r.police||getComputedStyle(document.body).fontFamily};r.policeTitre&&(n["--cm-police-titre"]=r.policeTitre),r.ombre&&(n["--cm-ombre"]=r.ombre),r.lien&&(n["--cm-lien"]=r.lien);for(let[o,a]of Object.entries(n))i.style.setProperty(o,a);let l=window.matchMedia(`(max-width: ${p.seuilMobile-1}px)`),h=()=>i.style.setProperty("--cm-bas",`${l.matches?p.basMobile:p.bas}px`);h(),l.addEventListener("change",h);let g=(o,a={})=>{document.dispatchEvent(new CustomEvent("chatbot:evenement",{detail:{type:o,...a}}))},$=f("button",{classe:"bouton",type:"button","aria-expanded":"false","aria-label":t.ouvrir},[Q("bulle"),f("span",{texte:t.bouton})]),P=f("button",{classe:"fermer",type:"button","aria-label":t.fermer},[Q("croix")]),C=f("div",{classe:"fil",role:"log","aria-live":"polite",tabindex:"-1"}),V=f("input",{classe:"champ",type:"text",name:"question",autocomplete:"off",enterkeyhint:"send",maxlength:"200",placeholder:t.champ,"aria-label":t.champ}),oe=f("form",{classe:"saisie"},[V,f("button",{classe:"envoyer",type:"submit","aria-label":t.envoyer},[Q("envoi")])]),N=f("div",{classe:"actions"});if(e.sortie){let o=Y(e.sortie,"principale");o.addEventListener("click",()=>{g("sortie",{href:e.sortie.href}),/^\/?#/.test(e.sortie.href)&&_()}),N.append(o)}for(let o of e.contacts){let a=Y(o);a.addEventListener("click",()=>g("contact",{href:o.href})),N.append(a)}let Ae=f("div",{classe:"pied"},[...N.childElementCount?[N]:[],oe]),q=f("section",{classe:"panneau",role:"dialog","aria-label":t.titre,hidden:!0},[f("header",{classe:"entete"},[f("div",{classe:"entete-textes"},[f("h2",{classe:"titre",texte:t.titre}),t.sousTitre?f("p",{classe:"sous-titre",texte:t.sousTitre}):""]),P]),C,Ae]);m.append(q,$);let Se=window.matchMedia("(prefers-reduced-motion: reduce)"),k=o=>{C.scrollTo({top:Math.max(0,o.offsetTop-C.offsetTop-12),behavior:Se.matches?"auto":"smooth"})},z=()=>C.querySelectorAll(".choix").forEach(o=>o.remove());function w(o,a){let d=f("div",{classe:`bulle ${o}`});for(let x of String(a).split(/\n{2,}/))x.trim()&&d.append(f("p",{texte:x.trim()}));return C.append(d),d}function W(){b++,!(!e.relance||s||b<e.relance.apres)&&re("seuil")}let ne=e.relance?.contacts??e.contacts;function re(o){s=!0,w("bot relance",e.relance?.texte??K).append(f("div",{classe:"actions"},ne.map(d=>{let x=Y(d);return x.addEventListener("click",()=>g("contact",{href:d.href,depuis:"relance"})),x}))),g("relance",{echanges:b,raison:o})}function M(o,a){let d=f("div",{classe:"choix"},[o?f("p",{classe:"choix-titre",texte:o}):"",...a]);return C.append(d),d}let R=o=>f("button",{classe:"puce",type:"button",texte:o.question,clic:()=>le(o)}),T=()=>f("button",{classe:"puce discrete",type:"button",texte:t.autresSujets,clic:()=>X(!0)}),B=new Map;for(let o of e.questions)B.set(o.question,(B.get(o.question)??0)+1);let Me=new Map(e.categories.map(o=>[o.id,o.label])),Ce=o=>{let a=B.get(o.question)>1?o.groupe||Me.get(o.categorie):"",d=R(o);return a&&(d.textContent=`${o.question} (${a})`),d};function ae(o){let a=[...new Set(o.filter(d=>d.groupe).map(d=>d.groupe))];return[...o.filter(d=>!d.groupe).map(R),...a.map(d=>f("button",{classe:"puce groupe",type:"button",texte:d,clic:()=>ke(d,o)}))]}function ke(o,a){z();let d=w("moi",o);M(t.choisirQuestion,[...a.filter(x=>x.groupe===o).map(R),T()]),k(d),g("groupe",{nom:o})}let L=e.parcours,ie=new Map((L?.etapes??[]).map(o=>[o.id,o])),ze=new Map((L?.resultats??[]).map(o=>[o.id,o])),I=[],F=[],Te=()=>f("button",{classe:"puce parcours",type:"button",texte:L.label,clic:()=>se()});function se(){z(),I=[],F=[];let o=w("moi",L.label);ce(ie.get(L.depart)),k(o),g("parcours",{etape:"debut"})}function ce(o){w("bot",o.question),M("",[...o.choix.map(a=>f("button",{classe:"puce",type:"button",texte:a.label,clic:()=>Le(o,a)})),T()])}function Le(o,a){z(),I.push(a.label),a.note&&!F.includes(a.note)&&F.push(a.note);let d=w("moi",a.label);g("parcours",{etape:o.id,choix:a.label});let x=ie.get(a.suite);x?ce(x):je(ze.get(a.suite)),k(d)}function je(o){let a=w("bot",[o.reponse,...F].join(`

`)),d=encodeURIComponent(I.join(" · "));o.actions.length>0&&a.append(f("div",{classe:"actions"},o.actions.map(x=>{let E={label:x.label,href:x.href.split("{chemin}").join(d)},A=Y(E);return A.addEventListener("click",()=>{g("contact",{href:E.href,depuis:"parcours"}),(/^\/?[?#]/.test(E.href)||E.href.startsWith("/"))&&_()}),A}))),o.liens.length>0&&a.append(f("div",{classe:"liens"},[f("p",{classe:"liens-titre",texte:t.enSavoirPlus}),...o.liens.map(x=>te(x,""))])),g("parcours-resultat",{id:o.id,chemin:[...I]}),W(),M("",[f("button",{classe:"puce",type:"button",texte:t.recommencer,clic:()=>se()}),T()])}function X(o=!1){z();let a=L?[Te()]:[],d=e.categories.length>1?M("",[...a,...e.categories.map(x=>f("button",{classe:"puce",type:"button",texte:x.label,clic:()=>Pe(x)}))]):M("",[...a,...ae(e.questions)]);o&&k(d)}function Pe(o){z();let a=w("moi",o.label);M(t.choisirQuestion,[...ae(e.questions.filter(d=>d.categorie===o.id)),T()]),k(a),g("categorie",{id:o.id})}function le(o,{depuis:a="choix"}={}){z(),y.add(o.id);let d=a==="recherche"?null:w("moi",o.question),x=w("bot",o.reponse);o.liens.length>0&&x.append(f("div",{classe:"liens"},[f("p",{classe:"liens-titre",texte:t.enSavoirPlus}),...o.liens.map(S=>te(S,""))])),W();let E=o.suites.map(S=>c.get(S)),A=e.questions.filter(S=>S.categorie===o.categorie&&S.groupe===o.groupe&&S.id!==o.id),j=(E.length>0?E:A).filter(S=>!y.has(S.id)).slice(0,3);M(j.length>0?t.suite:"",[...j.map(R),T()]),k(d??x),g("question",{id:o.id,depuis:a})}function qe(o){z();let a=w("moi",o),d=xe(o),x=d.contact&&ne.length>0,E=be(u,x?d.reste:o),A=E.map(j=>c.get(j.id));g("recherche",{texte:o,resultats:A.map(j=>j.id)}),x&&re("demande"),A.length===0?(x||(w("bot",t.aucuneReponse),W()),X()):A.length===1&&E[0].couverture>=.5&&E[0].franc?le(A[0],{depuis:"recherche"}):M(t.questionsProches,[...A.map(Ce),T()]),k(a)}let pe=!1;function ue(){q.hidden&&(pe||(pe=!0,w("bot",t.accueil),X()),q.hidden=!1,$.hidden=!0,$.setAttribute("aria-expanded","true"),C.focus({preventScroll:!0}),g("ouverture"))}function _(){q.hidden||(q.hidden=!0,$.hidden=!1,$.setAttribute("aria-expanded","false"),$.focus({preventScroll:!0}))}return $.addEventListener("click",ue),P.addEventListener("click",_),m.addEventListener("keydown",o=>{o.key==="Escape"&&_()}),oe.addEventListener("submit",o=>{o.preventDefault();let a=V.value.trim();a&&(V.value="",qe(a))}),document.querySelectorAll("[data-chatbot]").forEach(o=>o.remove()),document.body.append(i),{hote:i,ouvrir:ue,fermer:_,demonter(){l.removeEventListener("change",h),i.remove()}}}var Be=document.currentScript,H=null;function $e(e){return H||(H=we(me(e)),H)}async function Ee(){let e=Be?.dataset.config;if(e)try{let t=await fetch(e,{credentials:"omit"});if(!t.ok)throw new Error(`${e} : réponse ${t.status}`);$e(await t.json())}catch(t){console.warn("[chatbot] widget non monté.",t)}}window.ClaudeModules=window.ClaudeModules??{};window.ClaudeModules.chatbot={monter:$e,version:"0.8.0"};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ee,{once:!0}):Ee();})();

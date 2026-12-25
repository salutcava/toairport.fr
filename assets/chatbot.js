/* chatbot 0.4.1 - questions et réponses prédéfinies, sans IA */
(()=>{var me={bouton:"Une question ?",titre:"Questions fréquentes",sousTitre:"Réponses préparées à l'avance.",accueil:"Bonjour. Choisissez un sujet ou écrivez votre question.",choisirQuestion:"Questions sur ce sujet :",questionsProches:"Questions proches :",aucuneReponse:"Aucune réponse préparée ne correspond à cette question.",autresSujets:"Autres sujets",suite:"Autre question ?",enSavoirPlus:"En savoir plus",champ:"Écrire une question",envoyer:"Envoyer",ouvrir:"Ouvrir les questions fréquentes",fermer:"Fermer"},Y="Pour une réponse directe, écrivez-nous.",he={accent:"#1f4fd8",surAccent:"#ffffff",fond:"#f4f4f1",carte:"#ffffff",texte:"#1c1c1a",ombre:"",lien:"",rayon:12,police:"",policeTitre:""},xe={cote:"droite",bas:24,basMobile:24,seuilMobile:768},ee=/^(#[0-9a-f]{3,8}|(rgb|hsl)a?\([0-9a-z%.,/\s-]+\))$/i,be=/^[\w\s"',()-]*$/;function U(e){return typeof e!="string"||e===""?!1:/^(\/(?!\/)|#|\?)/.test(e)?!0:/^(https?:\/\/|tel:|mailto:|sms:)/i.test(e)}function w(e){return typeof e=="string"&&e.trim()!==""}function te(e){let t=[];if(!e||typeof e!="object")throw new Error("Configuration absente ou illisible.");let o=Array.isArray(e.categories)?e.categories:[],i=new Set;o.forEach((r,c)=>{!w(r?.id)||!w(r?.label)?t.push(`categories[${c}] : id et label obligatoires.`):i.has(r.id)?t.push(`categories[${c}] : id « ${r.id} » en double.`):i.add(r.id)});let a=Array.isArray(e.questions)?e.questions:[];a.length===0&&t.push("questions : au moins une question est obligatoire.");let s=new Set;if(a.forEach((r,c)=>{let p=`questions[${c}]`;if(!w(r?.id))return t.push(`${p} : id obligatoire.`);s.has(r.id)&&t.push(`${p} : id « ${r.id} » en double.`),s.add(r.id),w(r.question)||t.push(`${p} : question obligatoire.`),w(r.reponse)||t.push(`${p} : reponse obligatoire.`),r.categorie!==void 0&&!i.has(r.categorie)&&t.push(`${p} : categorie « ${r.categorie} » inconnue.`);for(let b of r.liens??[])(!w(b?.label)||!U(b?.href))&&t.push(`${p} : lien refusé (${b?.href}).`)}),a.forEach((r,c)=>{for(let p of r?.suites??[])s.has(p)||t.push(`questions[${c}] : suite « ${p} » inconnue.`)}),o.length>0){a.forEach((r,c)=>{r&&r.categorie===void 0&&t.push(`questions[${c}] : categorie obligatoire quand des catégories existent.`)});for(let r of o)r?.id&&!a.some(c=>c?.categorie===r.id)&&t.push(`categorie « ${r.id} » : aucune question.`)}let x=[];e.sortie&&x.push(["sortie",e.sortie]),(e.contacts??[]).forEach((r,c)=>x.push([`contacts[${c}]`,r]));for(let[r,c]of x)(!w(c?.label)||!U(c?.href))&&t.push(`${r} : label et lien valide obligatoires.`);let h=null;if(e.relance){let r=e.relance.apres??3;Number.isInteger(r)&&r>=1&&r<=20||t.push("relance.apres : entier entre 1 et 20."),e.relance.texte!==void 0&&!w(e.relance.texte)&&t.push("relance.texte : texte non vide.");let c=Array.isArray(e.relance.contacts)?e.relance.contacts:[];c.length===0&&t.push("relance.contacts : au moins un contact."),c.forEach((p,b)=>{(!w(p?.label)||!U(p?.href))&&t.push(`relance.contacts[${b}] : label et lien valide obligatoires.`)}),h={apres:r,texte:e.relance.texte??Y,contacts:c.map(p=>({label:p?.label,href:p?.href}))}}let u={...he,...e.theme??{}};for(let r of["accent","surAccent","fond","carte","texte"])ee.test(u[r])||t.push(`theme.${r} : couleur refusée (${u[r]}).`);for(let r of["ombre","lien"])u[r]!==""&&!ee.test(u[r])&&t.push(`theme.${r} : couleur refusée (${u[r]}).`);for(let r of["police","policeTitre"])(typeof u[r]!="string"||!be.test(u[r]))&&t.push(`theme.${r} : police refusée.`);Number.isFinite(u.rayon)&&u.rayon>=0&&u.rayon<=32||t.push("theme.rayon : nombre entre 0 et 32.");let m={...xe,...e.position??{}};["droite","gauche"].includes(m.cote)||t.push("position.cote : « droite » ou « gauche ».");for(let r of["bas","basMobile","seuilMobile"])Number.isFinite(m[r])&&m[r]>=0||t.push(`position.${r} : nombre positif.`);if(t.length>0)throw new Error(`Configuration du chatbot refusée :
- ${t.join(`
- `)}`);return{categories:o.map(r=>({id:r.id,label:r.label})),questions:a.map(r=>({id:r.id,categorie:r.categorie,question:r.question,reponse:r.reponse,liens:(r.liens??[]).map(c=>({href:c.href,label:c.label})),suites:[...r.suites??[]],motsCles:[...r.motsCles??[]]})),sortie:e.sortie?{label:e.sortie.label,href:e.sortie.href}:null,contacts:(e.contacts??[]).map(r=>({label:r.label,href:r.href})),relance:h,textes:{...me,...e.textes??{}},theme:u,position:m}}var ge=new Set("a ai au aux avec ce ces cet cette c ca d dans de des du elle en es est et eu il ils j je l la le les leur lui m ma mais me mes moi mon n ne nos notre nous on ou par pas pour qu que quel quelle quelles quels qui s sa se ses si son sur t ta te tes toi ton tu un une vos votre vous y bonjour bonsoir salut merci svp stp est-ce peut peux pouvez puis faire fait faut avoir etre suis sommes etes sont ai as avez ont veux voudrais voulez aimerais savoir comment quand quoi ou y a-t-il".split(/\s+/)),O={motsCles:4,question:3,reponse:1},ve=new Set("contact contacter joindre mail email courriel telephone tel numero appeler appel rappeler whatsapp sms humain conseiller interlocuteur ecrire parler".split(" ").map(e=>re(e)));function ye(e){return String(e??"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/œ/g,"oe").replace(/[^a-z0-9]+/g," ").trim()}function we(e){return re(e)}function re(e){return e.length>4&&/(s|x)$/.test(e)&&(e=e.slice(0,-1)),e.length>4&&e.endsWith("e")&&(e=e.slice(0,-1)),e}function Q(e){return ye(e).split(" ").filter(t=>t.length>1&&!ge.has(t)).map(we)}function ne(e){let t=Q(e),o=t.filter(i=>!ve.has(i));return{contact:o.length<t.length,reste:o.join(" ")}}function Ee(e,t){if(Math.abs(e.length-t.length)>1)return!1;let o=0;for(;o<e.length&&o<t.length&&e[o]===t[o];)o++;let i=e.length-1,a=t.length-1;for(;i>=o&&a>=o&&e[i]===t[a];)i--,a--;return i-o+1<=1&&a-o+1<=1}function Se(e,t){if(e===t)return 1;let o=Math.min(e.length,t.length);return o>=4&&(t.startsWith(e)||e.startsWith(t))?.7:o>=4&&Ee(e,t)?.5:0}function oe(e){let t=e.map(a=>{let s=new Map,x=(h,u)=>{for(let m of Q(h))(s.get(m)??0)<u&&s.set(m,u)};return x(a.reponse,O.reponse),x(a.question,O.question),x((a.motsCles??[]).join(" "),O.motsCles),{id:a.id,mots:s}}),o=new Map;for(let a of t)for(let s of a.mots.keys())o.set(s,(o.get(s)??0)+1);let i=new Map;for(let[a,s]of o)i.set(a,Math.log(1+t.length/s)/Math.log(1+t.length));return{fiches:t,rarete:i}}function ae(e,t,{maximum:o=3,plancherRelatif:i=.45}={}){let a=[...new Set(Q(t))];if(a.length===0)return[];let s=[];for(let h of e.fiches){let u=0,m=0,r=0;for(let c of a){let p=0;for(let[b,g]of h.mots){let y=Se(c,b);if(y===0)continue;let M=y*g*(e.rarete.get(b)??0);M>p&&(p=M),g>r&&(r=g)}u+=p,p>0&&m++}u>0&&s.push({id:h.id,score:u,couverture:m/a.length,franc:r>=O.question})}if(s.sort((h,u)=>u.score-h.score),s.length===0)return[];let x=s[0].score*i;return s.filter(h=>h.score>=x).slice(0,o)}var B=`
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
.bulle.moi {
  align-self: flex-end;
  border-bottom-right-radius: 2px;
  color: var(--cm-sur-accent);
  font-weight: 500;
  background: linear-gradient(160deg, var(--cm-accent), var(--cm-accent-fonce));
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
.action.principale {
  border-color: transparent;
  color: var(--cm-sur-accent);
  background:
    linear-gradient(180deg, color-mix(in srgb, #fff 14%, transparent), transparent 60%),
    linear-gradient(160deg, var(--cm-accent), var(--cm-accent-fonce));
  box-shadow: var(--cm-ombre-contact), 0 10px 20px -12px color-mix(in srgb, var(--cm-accent-fonce) 80%, transparent);
}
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
`;var ie="http://www.w3.org/2000/svg",Ae={bulle:["M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z","M9.8 7.6a2.3 2.3 0 1 1 3.3 2.1c-.7.4-1.1.8-1.1 1.6","M12 13.6v.1"],croix:["M6 6l12 12","M18 6L6 18"],envoi:["M5 12h14","M13 6l6 6-6 6"]};function V(e){let t=document.createElementNS(ie,"svg");t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width","2"),t.setAttribute("stroke-linecap","round"),t.setAttribute("stroke-linejoin","round"),t.setAttribute("aria-hidden","true");for(let o of Ae[e]){let i=document.createElementNS(ie,"path");i.setAttribute("d",o),t.append(i)}return t}function l(e,t={},o=[]){let i=document.createElement(e);for(let[a,s]of Object.entries(t))s==null||s===!1||(a==="classe"?i.className=s:a==="texte"?i.textContent=s:a==="clic"?i.addEventListener("click",s):i.setAttribute(a,s===!0?"":s));return i.append(...o),i}function F(e,t){let o=/^https?:\/\//i.test(e.href);return l("a",{classe:t,href:e.href,texte:e.label,target:o?"_blank":void 0,rel:o?"noopener noreferrer":void 0})}function se(e){let{textes:t,theme:o,position:i}=e,a=new Map(e.questions.map(n=>[n.id,n])),s=oe(e.questions),x=new Set,h=0,u=!1,m=l("div",{"data-chatbot":!0,"data-cote":i.cote}),r=m.attachShadow({mode:"open"});if("adoptedStyleSheets"in r&&typeof CSSStyleSheet.prototype.replaceSync=="function"){let n=new CSSStyleSheet;n.replaceSync(B),r.adoptedStyleSheets=[n]}else r.append(l("style",{texte:B}));let c={"--cm-accent":o.accent,"--cm-sur-accent":o.surAccent,"--cm-fond":o.fond,"--cm-carte":o.carte,"--cm-texte":o.texte,"--cm-rayon":`${o.rayon}px`,"--cm-police":o.police||getComputedStyle(document.body).fontFamily};o.policeTitre&&(c["--cm-police-titre"]=o.policeTitre),o.ombre&&(c["--cm-ombre"]=o.ombre),o.lien&&(c["--cm-lien"]=o.lien);for(let[n,d]of Object.entries(c))m.style.setProperty(n,d);let p=window.matchMedia(`(max-width: ${i.seuilMobile-1}px)`),b=()=>m.style.setProperty("--cm-bas",`${p.matches?i.basMobile:i.bas}px`);b(),p.addEventListener("change",b);let g=(n,d={})=>{document.dispatchEvent(new CustomEvent("chatbot:evenement",{detail:{type:n,...d}}))},y=l("button",{classe:"bouton",type:"button","aria-expanded":"false","aria-label":t.ouvrir},[V("bulle"),l("span",{texte:t.bouton})]),M=l("button",{classe:"fermer",type:"button","aria-label":t.fermer},[V("croix")]),S=l("div",{classe:"fil",role:"log","aria-live":"polite",tabindex:"-1"}),R=l("input",{classe:"champ",type:"text",name:"question",autocomplete:"off",enterkeyhint:"send",maxlength:"200",placeholder:t.champ,"aria-label":t.champ}),W=l("form",{classe:"saisie"},[R,l("button",{classe:"envoyer",type:"submit","aria-label":t.envoyer},[V("envoi")])]),z=l("div",{classe:"actions"});if(e.sortie){let n=F(e.sortie,"action principale");n.addEventListener("click",()=>{g("sortie",{href:e.sortie.href}),/^\/?#/.test(e.sortie.href)&&_()}),z.append(n)}for(let n of e.contacts){let d=F(n,"action");d.addEventListener("click",()=>g("contact",{href:n.href})),z.append(d)}let pe=l("div",{classe:"pied"},[...z.childElementCount?[z]:[],W]),T=l("section",{classe:"panneau",role:"dialog","aria-label":t.titre,hidden:!0},[l("header",{classe:"entete"},[l("div",{classe:"entete-textes"},[l("h2",{classe:"titre",texte:t.titre}),t.sousTitre?l("p",{classe:"sous-titre",texte:t.sousTitre}):""]),M]),S,pe]);r.append(T,y);let ue=window.matchMedia("(prefers-reduced-motion: reduce)"),q=n=>{S.scrollTo({top:Math.max(0,n.offsetTop-S.offsetTop-12),behavior:ue.matches?"auto":"smooth"})},L=()=>S.querySelectorAll(".choix").forEach(n=>n.remove());function A(n,d){let f=l("div",{classe:`bulle ${n}`});for(let v of String(d).split(/\n{2,}/))v.trim()&&f.append(l("p",{texte:v.trim()}));return S.append(f),f}function X(){h++,!(!e.relance||u||h<e.relance.apres)&&G("seuil")}let H=e.relance?.contacts??e.contacts;function G(n){u=!0,A("bot relance",e.relance?.texte??Y).append(l("div",{classe:"actions"},H.map(f=>{let v=F(f,"action");return v.addEventListener("click",()=>g("contact",{href:f.href,depuis:"relance"})),v}))),g("relance",{echanges:h,raison:n})}function j(n,d){let f=l("div",{classe:"choix"},[n?l("p",{classe:"choix-titre",texte:n}):"",...d]);return S.append(f),f}let P=n=>l("button",{classe:"puce",type:"button",texte:n.question,clic:()=>J(n)}),D=()=>l("button",{classe:"puce discrete",type:"button",texte:t.autresSujets,clic:()=>I(!0)});function I(n=!1){L();let d=e.categories.length>1?j("",e.categories.map(f=>l("button",{classe:"puce",type:"button",texte:f.label,clic:()=>de(f)}))):j("",e.questions.map(P));n&&q(d)}function de(n){L();let d=A("moi",n.label);j(t.choisirQuestion,[...e.questions.filter(f=>f.categorie===n.id).map(P),D()]),q(d),g("categorie",{id:n.id})}function J(n,{depuis:d="choix"}={}){L(),x.add(n.id);let f=d==="recherche"?null:A("moi",n.question),v=A("bot",n.reponse);n.liens.length>0&&v.append(l("div",{classe:"liens"},[l("p",{classe:"liens-titre",texte:t.enSavoirPlus}),...n.liens.map(E=>F(E,""))])),X();let C=n.suites.map(E=>a.get(E)),k=e.questions.filter(E=>E.categorie===n.categorie&&E.id!==n.id),$=(C.length>0?C:k).filter(E=>!x.has(E.id)).slice(0,3);j($.length>0?t.suite:"",[...$.map(P),D()]),q(f??v),g("question",{id:n.id,depuis:d})}function fe(n){L();let d=A("moi",n),f=ne(n),v=f.contact&&H.length>0,C=ae(s,v?f.reste:n),k=C.map($=>a.get($.id));g("recherche",{texte:n,resultats:k.map($=>$.id)}),v&&G("demande"),k.length===0?(v||(A("bot",t.aucuneReponse),X()),I()):k.length===1&&C[0].couverture>=.5&&C[0].franc?J(k[0],{depuis:"recherche"}):j(t.questionsProches,[...k.map(P),D()]),q(d)}let K=!1;function Z(){T.hidden&&(K||(K=!0,A("bot",t.accueil),I()),T.hidden=!1,y.hidden=!0,y.setAttribute("aria-expanded","true"),S.focus({preventScroll:!0}),g("ouverture"))}function _(){T.hidden||(T.hidden=!0,y.hidden=!1,y.setAttribute("aria-expanded","false"),y.focus({preventScroll:!0}))}return y.addEventListener("click",Z),M.addEventListener("click",_),r.addEventListener("keydown",n=>{n.key==="Escape"&&_()}),W.addEventListener("submit",n=>{n.preventDefault();let d=R.value.trim();d&&(R.value="",fe(d))}),document.querySelectorAll("[data-chatbot]").forEach(n=>n.remove()),document.body.append(m),{hote:m,ouvrir:Z,fermer:_,demonter(){p.removeEventListener("change",b),m.remove()}}}var ke=document.currentScript,N=null;function le(e){return N||(N=se(te(e)),N)}async function ce(){let e=ke?.dataset.config;if(e)try{let t=await fetch(e,{credentials:"omit"});if(!t.ok)throw new Error(`${e} : réponse ${t.status}`);le(await t.json())}catch(t){console.warn("[chatbot] widget non monté.",t)}}window.ClaudeModules=window.ClaudeModules??{};window.ClaudeModules.chatbot={monter:le,version:"0.4.1"};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ce,{once:!0}):ce();})();

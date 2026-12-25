// Recopie le widget du chatbot depuis le dépôt claude-modules (module
// `chatbot`) dans assets/chatbot.js : npm run chatbot:maj.
// Le fichier est servi par notre domaine, pas chargé depuis un autre. Une
// mise à jour du module n'arrive ici que par cette commande, suivie d'un
// commit. Chemin du dépôt voisin en argument s'il n'est pas à côté.
import { execFileSync } from 'node:child_process';
import { copyFileSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const depot = resolve(process.argv[2] ?? '../../claudecode/claude-modules/chatbot');
execFileSync('npm', ['run', 'build'], { cwd: depot, stdio: 'inherit' });
copyFileSync(`${depot}/dist/chatbot.js`, 'assets/chatbot.js');
const version = /^\/\* chatbot (\S+)/u.exec(readFileSync('assets/chatbot.js', 'utf8'))?.[1];
console.log(`assets/chatbot.js : chatbot ${version}`);

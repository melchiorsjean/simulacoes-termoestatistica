// Gera a moldura HTML de cada página do catálogo cujo .js exista. Uso: node ferramentas/molduras.mjs
import fs from 'fs'; import vm from 'vm'; import {dirname, resolve} from 'path'; import {fileURLToPath} from 'url';
const D = resolve(dirname(fileURLToPath(import.meta.url)), '..'); vm.runInThisContext(fs.readFileSync(D + '/comum/catalogo.js', 'utf8') + ';globalThis.C=CATALOGO');
const M = {t: 'termo', m: 'moleculas', r: 'rede', n: 'niveis', e: 'movimento'}; let n = 0;
for (const p of C) { const base = `${D}/${p.pasta}/${p.arq}`; if (!fs.existsSync(base + '.js')) { if (p.pronta) console.log('FALTA', p.cod); continue; }
  const s = ['base', 'catalogo', ...[...p.motor].map(m => M[m])].map(f => `<script src="../comum/${f}.js"></script>`).join('');
  fs.writeFileSync(base + '.html', `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p.tit}</title><meta name="description" content="${p.perg}"><link rel="stylesheet" href="../comum/estilo.css"></head><body>
<main><div id="sim"></div><p id="aviso" class="aviso" role="status"></p><div id="controles" class="controles"></div><div id="extra"></div></main>
${s}<script src="${p.arq}.js"></script></body></html>
`); n++; }
console.log(n, 'molduras');

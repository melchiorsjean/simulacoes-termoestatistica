# Simulações de termodinâmica e mecânica estatística

Simulações interativas que acompanham o livro de Callen. Para usar no navegador: <https://melchiorsjean.github.io/simulacoes-termoestatistica/>. Para usar sem internet, baixe a pasta e abra `index.html` com dois cliques; não é preciso instalar nada. São cinquenta páginas; o que cada uma ensina está em [`PLANO.md`](PLANO.md).


- `capNN/`: uma página por simulação (o `.html` é só a moldura; a física e o desenho estão no `.js`)
- `comum/catalogo.js`: a lista das páginas, de onde saem a inicial e as molduras (`node ferramentas/molduras.mjs`)
- `comum/`: estilo, base das páginas e motores (`termo.js`, `moleculas.js`, `rede.js` e outros)
- `testes/`: `node testes/motores.mjs` confere a física dos motores; `node testes/navegador.mjs PASTA [códigos]` abre as páginas no Chromium, roda o roteiro de cada uma e grava fotos

**Autoria e licença.** Jean Michael Melchiors, com auxílio do Claude, da Anthropic. Textos, imagens e código sob a [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br), com o texto integral em [`LICENSE`](LICENSE): use, copie e adapte citando a autoria, sem fins comerciais e nos mesmos termos. A fonte embutida é um recorte da TeX Gyre Pagella ([GUST Font License](licencas/GUST-FONT-LICENSE.txt)).

# Simulações de termodinâmica e mecânica estatística

Simulações interativas que acompanham o livro de Callen. Para usar no navegador: <https://melchiorsjean.github.io/simulacoes-termoestatistica/>. Para usar sem internet, baixe a pasta e abra `index.html` com dois cliques; não é preciso instalar nada. O plano das cinquenta páginas está em [`PLANO.md`](PLANO.md).

**Prontas (piloto):** 1.2 Desenhe o caminho · 4.1 Depressa ou devagar · 5.1 A curva feita de tangentes · 9.1 Consertar van der Waals · 10.2 Ising ao vivo

- `capNN/`: uma página por simulação (o `.html` é só a moldura; a física e o desenho estão no `.js`)
- `comum/`: estilo, base das páginas e motores (`termo.js`, `moleculas.js`, `rede.js`)
- `testes/`: `node testes/motores.mjs` confere a física; `node testes/navegador.mjs PASTA` abre as páginas no Chromium, mexe em tudo e grava fotos

A fonte embutida é a TeX Gyre Pagella (GUST Font License).

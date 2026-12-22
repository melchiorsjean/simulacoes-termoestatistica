# Simulações de termodinâmica e mecânica estatística: plano

Cinquenta simulações interativas (38 essenciais) que acompanham o livro de Callen, capítulo a capítulo, ao longo de dois semestres. Citam as seções do livro, mas não reproduzem seu texto.

## 1. O que conta como simulação aqui

O modelo é o simulador dos modos normais: um sistema que nunca para, uma barra que muda uma coisa só, e uma pergunta que se responde mexendo. Cada página obedece a seis regras.

1. **Uma pergunta por página.** Ela aparece no topo e não se responde sem mexer nos controles.
2. **A física é calculada na hora.** Dinâmica molecular, Monte Carlo ou solução numérica das equações. Nada gravado, nada imposto. Se houver idealização, a página diz qual.
3. **O tempo não para.** Mudar um controle altera o sistema em andamento, sem reiniciar.
4. **Duas vistas ligadas.** O sistema (moléculas, êmbolo, rede) e a representação abstrata (a curva de S, o plano P–v, o potencial) mostram o mesmo estado ao mesmo tempo. É essa ligação que o papel não dá.
5. **Prever antes de ver.** Cada página traz de um a três desafios curtos: o aluno marca a previsão, mexe e confere.
6. **Poucos controles.** De um a quatro. O que não ajuda a responder à pergunta fica de fora.

**Teste para entrar no kit:** se um gráfico impresso ensinasse o mesmo, a simulação não entra.

## 2. As simulações

Prioridade: **A** essencial, **B** completa o tópico. O código traz o capítulo do livro. "Motor" remete à seção 3.

### Termodinâmica, primeira metade (Capítulos 1 a 8)

| Código | Simulação | Seções | O aluno mexe em | O que descobre | Motor | Pr. |
|---|---|---|---|---|---|---|
| 1.1 | **O que o instrumento enxerga** | 1.1, 1.2, 1.4 | número de átomos na fila, resolução do instrumento, anarmonicidade das ligações | a energia só some para quem não resolve os modos curtos; sem anarmonicidade ela não se reparte, e com pouca pode até voltar | E | A |
| 1.2 | **Desenhe o caminho** | 1.7, 1.8 | desenha com o mouse um processo no plano P–V | W e Q mudam a cada desenho, e a soma não | T | A |
| 2.1 | **Quem cede energia?** | 2.1, 2.4, 2.5 | energia repartida entre dois corpos com curvas S(U) à escolha | o corpo mais quente não é o de maior energia; o equilíbrio é a igualdade das inclinações | T | A |
| 2.2 | **A parede** | 1.5, 1.6, 1.9, 1.10, 2.7, 2.8 | torna a parede diatérmica, móvel ou permeável | cada vínculo removido libera uma direção no mapa de S, e o sistema sobe até o máximo permitido | T, M | A |
| 3.1 | **Oficina de relações fundamentais** | 1.10, 2.1 a 2.3, 3.1 a 3.3 | escolhe ou escreve S(U, V, N) | quais expressões violam os postulados, e que uma só função contém todas as equações de estado | T | B |
| 3.2 | **Um êmbolo, quatro matérias** | 3.4 a 3.7 | mesma operação em gás ideal, van der Waals, radiação e fita de borracha | o formalismo é um só; a radiação não resiste à compressão isotérmica, e a fita esquenta ao ser esticada | T | A |
| 3.3 | **Misturar custa?** | 3.4 | membranas semipermeáveis entre dois gases | a entropia de mistura vem do volume que cada gás ganha, e pode ser recuperada como trabalho | M | B |
| 4.1 | **Depressa ou devagar** | 4.1 a 4.3 | velocidade do êmbolo sobre um gás de moléculas | o que é "lento" se mede pelo tempo de relaxação; a pressa vira entropia | M | A |
| 4.2 | **Quanto trabalho dá para tirar?** | 4.4, 4.5 | fração do calor que passa por uma máquina reversível entre dois corpos | a temperatura final e o trabalho dependem do processo, e o máximo é o de ΔS = 0 | T | A |
| 4.3 | **Bancada de ciclos** | 4.6, 4.7, 4.10 | vértices de um ciclo em P–V e T–S: Carnot, Otto, Diesel, Brayton ou livre | por que nenhum supera o de Carnot, e quanto calor o ciclo rejeita à toa | T | A |
| 4.4 | **Eficiência ou potência?** | 4.9 | duração das etapas isotérmicas | a máquina mais eficiente não entrega potência alguma; o ótimo fica no meio | T | B |
| 5.1 | **A curva feita de tangentes** | 5.2, 5.3 | arrasta a tangente a Y(X); depois reconstrói a curva | Y(P) perde informação, a transformada não; por que o intercepto é a variável certa | T | A |
| 5.2 | **Máximo de S, mínimo de U** | 5.1 | percorre a superfície fundamental a U ou a S constante | os dois princípios escolhem o mesmo ponto | T | B |
| 6.1 | **Ligado a um reservatório** | 6.1, 6.2, 6.5 | posição de um êmbolo interno, com e sem reservatório | o potencial que se minimiza depende do que está fixo; F já inclui a entropia do reservatório | T, M | A |
| 6.2 | **Liquefazer um gás** | 6.3 | gás, pressão e temperatura de entrada, número de estágios | o estrangulamento só esfria abaixo da inversão: N₂ parte do ambiente, H₂ e He não | T | A |
| 6.3 | **O reator** | 2.9, 6.4, 6.6, 13.2 | T, P e quantidades em uma reação de gases ideais | o equilíbrio é o mínimo de G em função do avanço; como deslocá-lo | T | A |
| 7.1 | **Áreas iguais** | 7.1, 7.2, 12.5 | desenha um laço em P–V e vê a imagem em T–S | as relações de Maxwell dizem que as duas áreas são sempre iguais; trocar P, V por B, I não muda nada | T | A |
| 7.2 | **O jogo das derivadas** | 3.9, 7.3 a 7.5 | reduz uma derivada passo a passo e a mede em um fluido virtual | o procedimento leva sempre a c_P, α e κ_T, e o número medido confirma | T | B |
| 8.1 | **Desenhe uma matéria impossível** | 8.1 a 8.3 | deforma à mão a curva S(U) | onde a curva perde a concavidade, o sistema se separa em duas fases | T | A |
| 8.2 | **Provocar o equilíbrio** | 8.4, 8.5 | empurra um êmbolo e vê a resposta direta e a indireta | por que κ_T > κ_S, e em que sentido o sistema se opõe | T | B |

### Termodinâmica, segunda metade (Capítulos 9 a 14)

| Código | Simulação | Seções | O aluno mexe em | O que descobre | Motor | Pr. |
|---|---|---|---|---|---|---|
| 9.1 | **Consertar van der Waals** | 9.4 | temperatura e a altura da reta na isoterma | áreas iguais em P–v e cruzamento em g(P) são a mesma condição; o que é metaestável | T | A |
| 9.2 | **Gotas** | 9.1, 9.2 | temperatura e densidade de um fluido de moléculas que se atraem | condensação e ebulição aparecem sozinhas; a temperatura estaciona enquanto o calor entra | M | A |
| 9.3 | **Qual fase vence?** | 9.3, 9.5 | T e P, com as retas de μ de cada fase | a inclinação da curva de coexistência sai de Δs e Δv; o caso estranho da água | T | A |
| 9.4 | **Duas substâncias, uma tangente** | 9.6, 9.7 | T, composição e a preferência entre vizinhos | a tangente comum a g(x) gera o diagrama binário e a regra da alavanca; como a destilação funciona | T | A |
| 10.1 | **O vale que se divide** | 10.1, 10.2, 10.4 | T e campo no potencial de Landau, com ruído térmico | transições de primeira e segunda ordem, histerese, e por que tudo amolece no ponto crítico | T | A |
| 10.2 | **Ising ao vivo** | 10.3, 10.5, 10.6 | T, campo, tamanho da rede e um botão "afastar-se" | manchas de todos os tamanhos em T_c; ao se afastar, só o ponto crítico continua igual a si mesmo | R | A |
| 11.1 | **A escada até o zero** | 3.8, 11.1 a 11.3 | sequência de magnetizações isotérmicas e desmagnetizações adiabáticas | os degraus encolhem e nunca acabam; em um mundo sem Nernst, acabariam | T | A |
| 13.1 | **Do par à pressão** | 13.3, 13.4 | profundidade e alcance da força entre duas moléculas | o sinal de B(T) e a temperatura de Boyle; medidas em unidades críticas, as curvas de gases diferentes se juntam | M, T | A |
| 13.2 | **Osmose** | 13.5 | concentração e altura da coluna sobre uma membrana | a pressão osmótica é o μ do solvente se igualando, e só depende do número de partículas do soluto | M | B |
| 14.1 | **Bancada termoelétrica** | 14.1 a 14.9 | diferença de temperatura e corrente em um par de materiais | Seebeck e Peltier são o mesmo coeficiente medido de dois modos; onde nasce a entropia | T | A |

O **Capítulo 12** (sistemas gerais) não tem página própria, de propósito. Sua tese é que nada muda exceto os nomes, e ela se demonstra com um botão "trocar os nomes" em 5.1, 7.1 e 10.1, que passa de P, V a variáveis magnéticas ou elásticas. A Seção 13.1 é coberta por 3.2 e 16.2; a 13.6, por 16.3.

### Mecânica estatística (Capítulos 15 a 21)

| Código | Simulação | Seções | O aluno mexe em | O que descobre | Motor | Pr. |
|---|---|---|---|---|---|---|
| 15.1 | **Trocar quanta** | 15.1, 15.2, 15.5 | tamanho e energia de dois sólidos de Einstein | cada salto é ao acaso, e o conjunto vai ao máximo de Ω₁Ω₂; o pico afina com o tamanho | N | A |
| 15.2 | **Dois estados** | 15.3 | energia injetada em um conjunto de spins | o pico de Schottky, e o que acontece quando mais da metade está em cima | N | A |
| 15.3 | **A mola feita de entropia** | 15.4 | peso pendurado e temperatura de uma cadeia | aquecida, ela encurta; a força não vem de energia nenhuma | N | A |
| 16.1 | **De onde vem a exponencial** | 16.1 | tamanho do banho em contato com um sistema pequeno | ninguém impôs o fator de Boltzmann: ele surge quando o banho é grande | N | A |
| 16.2 | **Monte um espectro** | 16.2 a 16.5, 13.1 | arrasta níveis de energia e degenerescências | como ler uma curva de capacidade térmica: cada degrau é um espaçamento de níveis | N | A |
| 16.3 | **Einstein contra Debye** | 16.6, 16.7, 13.6 | relação entre frequências e temperatura, em cristais reais | os modos longos nunca congelam, e daí o T³ | N | B |
| 16.4 | **A cor de um forno** | 16.8 | temperatura e tamanho da cavidade | os modos altos congelam e salvam a energia total; a cor aparece na tela | N | A |
| 16.5 | **Ninguém tem a velocidade média** | 16.9 a 16.11 | massas, temperatura e condição inicial de um gás de discos | de qualquer início se chega a Maxwell; massas diferentes, mesma energia | M | A |
| 17.1 | **Vença a canônica** | 17.1, 17.2 | altura das barras de probabilidade, com a energia média fixa | tentar maximizar a desordem à mão leva à exponencial | N | A |
| 17.2 | **Superfície que captura** | 17.3 | T e μ de um gás sobre sítios de adsorção | o que μ faz: regula quantas partículas há, como T regula a energia | R | A |
| 18.1 | **Três maneiras de contar** | 18.1 a 18.3, 18.5 | poucas partículas em poucos orbitais, com a estatística à escolha | férmions se evitam, bósons se juntam, e a diferença some quando há estados de sobra | N | A |
| 18.2 | **O mar de Fermi** | 18.4 | T e densidade, do metal à anã branca | só a borda participa: capacidade térmica pequena e pressão enorme a T = 0 | N | A |
| 18.3 | **Condensar** | 18.6, 18.7 | T e densidade de um gás de Bose, em caixa ou armadilha | μ encosta em zero, e o estado fundamental recebe o excedente; por que com fótons isso não ocorre | N | A |
| 19.1 | **A janela** | 19.1 a 19.3 | tamanho do volume observado em um gás | as flutuações relativas caem com o tamanho, e delas se tira a capacidade térmica sem fornecer calor | M | A |
| 20.1 | **Errar por cima** | 20.1 | frequência do oscilador usado como aproximação | qualquer palpite dá um F maior que o exato; o melhor palpite é o mais baixo | N | B |
| 20.2 | **Campo médio contra a rede** | 20.2, 20.3 | número de vizinhos e temperatura | a solução gráfica da magnetização, e quando o campo médio acerta; o mesmo cálculo ordena uma liga | R, N | A |
| 21.1 | **Simetria quebrada** | 21.2, 21.5, 21.6 | rede de ponteiros, comprimento de onda de uma perturbação | girar todos juntos não custa nada, e por isso ondas longas quase não custam | R, E | B |
| 21.2 | **O passeio pelos estados** | 21.1, 21.8, 21.9 | conexões entre microestados | a simetria das transições basta para a equiprobabilidade; cortar uma ponte a destrói | N | A |

### Extras, além do livro

| Código | Simulação | Capítulo | O aluno mexe em | O que descobre | Motor | Pr. |
|---|---|---|---|---|---|---|
| X.1 | **Seja o demônio** | — | abre e fecha a portinhola com o teclado, ou programa a regra | dá para separar rápidas e lentas, até a memória encher; apagar cobra a conta | M | B |
| X.2 | **Puxar uma molécula** | — | velocidade com que se arrasta uma partícula em um fluido | em algumas repetições W < ΔF, e ainda assim a média exponencial acerta | E | B |

**Sem simulação própria**, porque a página só ilustraria o texto: definições e unidades (1.3 e 2.6), funções de Massieu (5.4 e 6.7) e os argumentos formais do poslúdio (21.3, 21.4 e 21.7). A Seção 4.8 entra como desafio em 4.3: medir T por uma razão de calores.

## 3. Cinco motores para cinquenta páginas

| Motor | O que faz | Validação |
|---|---|---|
| **T** Termodinâmica | relações fundamentais e equações de estado (ideal, van der Waals com a Tabela 3.1, radiação, borracha, paramagneto), caminhos, tangentes, envoltórias | equações do livro e exemplos resolvidos |
| **M** Moléculas | discos rígidos e moléculas que se atraem, em duas dimensões, com paredes, êmbolos e membranas | energia conservada; PV = NkT; distribuição de Maxwell |
| **R** Redes | Monte Carlo para Ising, adsorção, liga e rotores | solução exata de Onsager; isoterma de Langmuir |
| **N** Níveis | contagem, somas de partição, integrais de Fermi e Bose | limites clássicos e valores do livro |
| **E** Equações de movimento | osciladores e partícula browniana | energia conservada; soluções analíticas |

## 4. Formato

- **Arquivos:** uma página HTML por simulação e um índice por capítulo. Tudo abre com dois cliques, sem internet e sem instalar nada.
- **Visual:** o do simulador dos modos normais: fundo escuro, poucas cores, letra do livro. Haverá um tema claro para projetor.
- **Cores com sentido fixo** no kit inteiro: azul e laranja para os dois sistemas em comparação, amarelo para o que se observa. Nenhuma informação só pela cor.
- **Notação:** a do livro (W sobre o sistema, N em mols, \tilde N partículas), com vírgula decimal.
- **Cada página:** pergunta, simulação, controles, desafios, "o que olhar" em três linhas, "o que é aproximado aqui" e a seção do livro.
- **Para a aula:** tela cheia, atalhos de teclado e endereço que guarda os controles, para abrir já no caso que se quer mostrar.

## 5. Como garantir que não ensina errado

1. **Teste numérico** de cada página contra resultado exato, limite conhecido ou exemplo do livro. Sem teste aprovado, a página não entra no índice.
2. **Teste de uso** no navegador: controles nos extremos, arraste contínuo, tela de celular e de projetor.
3. **Limites declarados na página.** Os principais já se conhecem:
   - em duas dimensões, um gás monoatômico tem c = 1, e não 3/2, e o ponto crítico tem outros valores;
   - com centenas de moléculas, as flutuações são visíveis, e é preciso dizer quando isso é o assunto e quando é ruído;
   - van der Waals é qualitativo perto do ponto crítico e na inversão de Joule–Thomson.
4. **Leitura por um professor** a cada lote, antes do seguinte.

## 6. Ordem de construção

As cinquenta páginas estão prontas. A tabela registra a ordem em que foram feitas.

| Lote | Conteúdo | Páginas |
|---|---|---|
| 1. Piloto | 1.2, 4.1, 5.1, 9.1, 10.2 | 5 |
| 2 | restante dos Capítulos 1 a 4 | 9 |
| 3 | restante dos Capítulos 5 a 8 | 8 |
| 4 | restante dos Capítulos 9 a 14 | 8 |
| 5 | Capítulos 15 a 17 | 10 |
| 6 | Capítulos 18 a 21 e extras | 10 |

O piloto usa três dos cinco motores e os formatos mais diferentes entre si: desenhar com o mouse, moléculas, geometria, gráficos ligados e rede. O que se corrigir nele vale para as outras 45.

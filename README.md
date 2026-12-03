# Genival da Hora | Portfólio

> Portfólio pessoal feito como trabalho da disciplina Introdução à Computação, do curso de Ciência da Computação da CESAR School (2026).

🔗 **Site no ar:** [genivalhora.github.io/Portfolio](https://genivalhora.github.io/Portfolio/)

## Sobre o projeto
Quando comecei a montar meu portfólio, ele era só uma página HTML com fundo branco. Como sou fã de The Legend of Zelda: Ocarina of Time, quis trazer um pouco daquele clima de aventura pro site. Foi daí que veio a ideia da “Floresta mística”. Aos poucos, fui colocando as tochas, a tela de título e um menu com cara de RPG. Criei esses detalhes do meu jeito, sem usar nada do jogo.

Foi a chance de juntar duas coisas de que gosto: programação e jogos digitais.

## Páginas
| Página | O que tem |
|---|---|
| `index.html` | A tela de título: foto, caixa de diálogo de boas-vindas e botões para as outras páginas |
| `sobre.html` | Seis slots: linha do tempo, formação, interesses, inspirações, links de estudo e equipamentos |
| `projetos.html` | Maré Segura e CofreSeguro, com as tecnologias usadas, o botão "Ver mais" e o link do repositório |

Todas as páginas usam o mesmo `css/style.css` e o mesmo `js/main.js`.

## Tecnologias
- HTML (tags semânticas como `header`, `nav`, `main`, `section`, `article` e `footer`, e `details` no "Ver mais")
- CSS (Flexbox, Grid, variáveis, animações e media queries)
- JavaScript (os vaga-lumes do fundo)
- [Google Fonts](https://fonts.google.com): Jersey 15 (títulos), Atkinson Hyperlegible (textos) e VT323 (detalhes de RPG)
- [Pixelarticons](https://pixelarticons.com): os ícones em pixel art do Sobre mim
- [Simple Icons](https://simpleicons.org): os logos das etiquetas dos projetos e dos equipamentos
- [shields.io](https://shields.io): os badges do rodapé

## Recurso em JavaScript
Os vaga-lumes do fundo: usei o `for` para criar 30 vaga-lumes e o `Math.random()` para fazer com que aparecessem em posições diferentes e começassem a piscar em momentos diferentes. Eles param de se mexer para quem ativou a opção de reduzir movimento no sistema.

## Efeitos visuais (CSS)
- Tochas nas laterais da tela, com uma luz que tremula
- Menu com cara de cursor de RPG: a seta ▸ aparece na página atual e na opção em que o mouse passa
- Barra de status no topo (Nv.1 · CESAR School), que acompanha a rolagem da página
- Caixa de diálogo na tela de título, com o ▼ piscando no canto, como nos jogos
- Slots do Sobre mim que se acendem ao passar o mouse ou navegar pelo teclado
- Cartões de projeto que sobem e brilham, com zoom na imagem de capa

Assim como os vaga-lumes, essas animações param para quem ativou a opção de reduzir movimento.

## Identidade visual
| Elemento | Escolha |
|---|---|
| Fundo | Verde-escuro `#0F1612`, com uma luz verde `#22382C` vinda do topo |
| Caixas e cartões | Verde `#18241E` com bordas finas |
| Títulos, bordas e botões | Dourado `#D4AF37` |
| Destaques (links, vaga-lumes e etiquetas) | Ciano `#38BDF8` |
| Texto | Creme `#F3EFE6` e cinza `#94A39B` |
| Tochas | Laranja translúcido nas laterais |

## O que aprendi fazendo
O que mais me deu trabalho foi o `z-index` dos vaga-lumes: fazer com que eles ficassem na camada certa em relação aos outros elementos do site. Com esse erro, aprendi como funcionam as camadas no CSS e como a posição de um elemento pode interferir em outro.

Também percebi que nem sempre o problema está em uma parte complexa do código: às vezes é apenas um pequeno detalhe que passa despercebido. Por isso aprendi a importância de testar cada alteração que faço no site.

No começo, usar o Git pelo terminal parecia um pouco complicado. Com a prática, fui me acostumando com os comandos e entendendo que cada commit representa uma etapa da evolução do meu projeto. Também aprendi a organizar as minhas alterações e a corrigir erros com mais segurança. Devo isso à equipe da Forja, que organizou as oficinas de monitoria de Introdução à Computação: na oficina de Git e GitHub, aprendi a usar o Git como um profissional faria.

## Como ver o projeto
O jeito mais rápido é abrir o [site no ar](https://genivalhora.github.io/Portfolio/). Para ver no seu computador:

1. Clone este repositório:
   ```
   git clone https://github.com/GenivalHora/Portfolio.git
   ```
2. Abra o arquivo `index.html` no navegador (ou use a extensão Live Server do VS Code).
3. Use o menu do topo para ir entre Início, Sobre mim e Projetos. Clicar no nome "Genival da Hora", no topo de qualquer página, volta para a tela de título.

## Estrutura de pastas
```
├── index.html      página inicial (tela de título)
├── sobre.html      sobre mim
├── projetos.html   projetos
├── css/style.css   estilos
├── js/main.js      vaga-lumes
├── assets/img/     foto de perfil, fotos dos projetos e certificados
└── LICENSE         licença MIT
```

## Licença
Este projeto está sob a licença [MIT](LICENSE).

## Autor
Genival da Hora e Silva Neto · [LinkedIn](https://www.linkedin.com/in/genival-hora/) · [GitHub](https://github.com/GenivalHora)

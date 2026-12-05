# Portal Mystery — Jogo das Portas

Jogo de sorte em que o jogador atravessa **portais** rodada após rodada — um deles esconde um alien. Feito durante a **Imersão Dev da Alura (2025)**, aula 03 ("jogo das portas").

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-green)

## Demo

- **Jogar agora:** <https://math4ez.github.io/mistery-portal/>

## Prints

![Tela inicial](docs/screenshots/tela-inicial.png)

![Portais da rodada 1](docs/screenshots/portas.png)

## Como jogar

1. Clique em **INICIAR MISSÃO**.
2. A cada rodada, escolha um dos portais numerados. Um deles, sorteado, esconde o alien 👾.
3. Se escolher um portal seguro, você avança para a próxima rodada; se escolher o portal do alien, a missão falha.
4. O número de portais aumenta conforme as rodadas avançam: começa com 3 e chega a 5.
5. O **recorde** de rodadas seguidas fica salvo no navegador (`localStorage`).

### Power-ups

- **DICA (3 por partida):** revela por 1 segundo um portal seguro.
- **PULAR (1 por partida):** pula a rodada atual sem risco.
- A cada portal seguro há **30% de chance** de ganhar +1 dica ou +1 pulo (limitados a 5 dicas e 3 pulos).

## Tecnologias

- **HTML, CSS e JavaScript puros** — sem frameworks e sem build.
- **particles.js 2.0.0** (via CDN) para o fundo de partículas interativo.
- Fontes **Orbitron** e **Press Start 2P** (Google Fonts).
- Visual neon com buraco negro e gradientes em CSS.

## Como rodar localmente

```bash
git clone https://github.com/math4ez/mistery-portal.git
cd mistery-portal
python3 -m http.server 8000
```

Depois abra <http://localhost:8000> no navegador. Também dá para abrir o `index.html` direto no navegador. É preciso estar online: o particles.js e as fontes vêm de CDNs externas.

## Estrutura de arquivos

```text
mistery-portal/
├── LICENSE
├── README.md
├── index.html   # tela do jogo, portais, placar, power-ups
├── script.js    # regras, rodadas, recorde, dicas e pulos
└── style.css    # tema neon, animações, responsividade
```

## Limitações e observações

- O `index.html` tem a estrutura do documento duplicada (veio de um *partial* do CodePen: há dois `<html>`, `<head>` e `<body>`) e carrega o `script.js` **duas vezes**. O jogo funciona, mas o código merece uma limpeza.
- O recorde é salvo só no navegador (não há placar online nem login).
- O jogo não tem testes automatizados nem sistema de build.
- Os textos da interface estão em português.

# Portal Mystery — Jogo das Portas

Jogo de sorte em que o jogador atravessa **portais** rodada após rodada — um deles esconde um alien. Feito durante a **Imersão Dev da Alura (2025)**, aula 03 ("jogo das portas").

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
© 2026 Matheus Brasil. Todos os direitos reservados.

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

Depois abra <http://localhost:8000> no navegador. Também dá para abrir o `index.html` direto no navegador. O jogo funciona mesmo sem internet: o particles.js e as fontes vêm de CDNs externas, mas se elas não carregarem o jogo continua normal, só sem o fundo de partículas e com a fonte padrão.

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

- O recorde é salvo só no navegador (não há placar online nem login).
- O jogo não tem testes automatizados nem sistema de build.
- Os textos da interface estão em português.

## Correções (dez/2026)

- `index.html` reescrito: antes o documento era duplicado (dois `<html>`, `<head>` e `<body>`, resto de *partial* do CodePen) e o `script.js` carregava duas vezes; agora é um documento único, em `pt-BR` e com `viewport` para o celular.
- **O jogo travava depois de perder:** o botão "JOGAR NOVAMENTE" ficava dentro do container das portas e era apagado quando as portas eram criadas, então não havia como recomeçar sem recarregar a página. O botão agora fica fora do container.
- **Era impossível perder nas primeiras rodadas:** o alien era sorteado de 1 a 5 mesmo quando só havia 3 portas — podia cair numa porta que nem existia. Agora o sorteio respeita a quantidade de portas da rodada.
- **Dica e pulo durante a revelação:** usar dica ou pulo nos 2 segundos da revelação podia avançar duas rodadas de uma vez ou reativar uma porta já resolvida. Agora os power-ups travam quando a rodada é resolvida e os timers de rodadas antigas são ignorados.
- **Sem internet o jogo não abria:** se o CDN do particles.js falhasse, o erro travava a inicialização e o botão de jogar nunca funcionava. Agora o fundo de partículas é opcional.
- **Celular:** sem `viewport` a página abria com zoom errado; título, caixa de mensagem e botões estouravam a largura; as 5 portas não cabiam na tela; e as animações infinitas de fundo travavam o jogo. Agora as portas cabem (5 por linha até em telas de 360 px), nada passa da largura da tela e as animações pesadas são desligadas no celular.
- Portas viraram botões de verdade (`<button>`): dá para jogar pelo teclado e o leitor de tela anuncia cada portal.
- O aviso de power-up ganho (+1 DICA / +1 PULO) não tinha estilo nenhum no CSS e aparecia sem formatação no fim da página; agora é um selo fixo no rodapé da tela, com animação de saída.

## Licença

© 2026 Matheus Brasil. Todos os direitos reservados. Este código é disponibilizado apenas para visualização no portfólio; não é permitido copiar, usar, modificar ou redistribuir sem autorização prévia.

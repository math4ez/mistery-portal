// Portal Mystery — jogo das portas
// Regras: a cada rodada um portal esconde o alien. Escolha um portal seguro
// para avançar; se escolher o do alien, a missão falha. O número de portais
// cresce com as rodadas (3 no início, até 5).

let vitorias = 0;
let recorde = 0;
let rodadaAtual = 0;
let dicasDisponiveis = 3;
let pulosDisponiveis = 1;
let portaMonstro = 0;
let jogoAtivo = false;
let rodadaResolvida = false;
// Identificador da rodada atual: timers de uma rodada encerrada (dica, pulo
// ou fim de rodada) não podem avançar nem reativar uma rodada posterior.
let rodadaId = 0;

// Elementos do DOM
const botaoJogar = document.getElementById('botaoJogar');
const gameContainer = document.getElementById('gameContainer');
const contadorElement = document.getElementById('contador');
const recordeElement = document.getElementById('recorde');
const mensagemElement = document.getElementById('mensagem');
const dicaBtn = document.getElementById('dicaBtn');
const pularBtn = document.getElementById('pularBtn');

// O recorde fica no navegador, mas o acesso ao localStorage pode falhar
// (modo privado, arquivo aberto direto). Isso nunca pode quebrar o jogo.
function lerRecorde() {
    try {
        const salvo = localStorage.getItem('recordePortalMystery');
        const numero = parseInt(salvo, 10);
        return Number.isFinite(numero) && numero > 0 ? numero : 0;
    } catch (e) {
        return 0;
    }
}

function salvarRecorde(valor) {
    try {
        localStorage.setItem('recordePortalMystery', String(valor));
    } catch (e) {
        // Sem recorde salvo, o jogo continua normalmente.
    }
}

// Inicialização das partículas (fundo opcional: sem internet ou com o CDN
// fora do ar, o jogo precisa funcionar do mesmo jeito).
function initParticles() {
    if (typeof particlesJS === 'undefined') return;
    try {
        particlesJS("particles-js", {
            "particles": {
                "number": {
                    // Menos partículas no celular: o fundo pesava e travava o jogo.
                    "value": window.innerWidth < 768 ? 60 : 150,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": ["#00f7ff", "#ff00f7", "#f7ff00"]
                },
                "shape": {
                    "type": "circle",
                    "stroke": {
                        "width": 0,
                        "color": "#000000"
                    }
                },
                "opacity": {
                    "value": 0.7,
                    "random": true,
                    "anim": {
                        "enable": true,
                        "speed": 1,
                        "opacity_min": 0.1,
                        "sync": false
                    }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": {
                        "enable": true,
                        "speed": 2,
                        "size_min": 0.1,
                        "sync": false
                    }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#533483",
                    "opacity": 0.4,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 1,
                    "direction": "none",
                    "random": true,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": {
                        "enable": true,
                        "rotateX": 600,
                        "rotateY": 1200
                    }
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "repulse"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                },
                "modes": {
                    "repulse": {
                        "distance": 100,
                        "duration": 0.4
                    },
                    "push": {
                        "particles_nb": 4
                    }
                }
            },
            "retina_detect": true
        });
    } catch (e) {
        // O fundo é só visual: se falhar, o jogo continua.
    }
}

function atualizarPowerUps() {
    const travados = !jogoAtivo || rodadaResolvida;
    dicaBtn.disabled = travados || dicasDisponiveis <= 0;
    pularBtn.disabled = travados || pulosDisponiveis <= 0;
    dicaBtn.textContent = `DICA (${dicasDisponiveis})`;
    pularBtn.textContent = `PULAR (${pulosDisponiveis})`;
}

// Função para voltar à tela inicial
function voltarParaTelaInicial() {
    // Resetar variáveis (exceto recorde)
    vitorias = 0;
    rodadaAtual = 0;
    dicasDisponiveis = 3;
    pulosDisponiveis = 1;
    jogoAtivo = false;
    rodadaResolvida = false;

    // Limpar o container do jogo (o botão de jogar fica fora dele, então
    // continua na página e pode ser clicado para recomeçar).
    gameContainer.innerHTML = '';

    // Atualizar a UI
    contadorElement.textContent = '0';
    mensagemElement.textContent = '';

    // Mostrar o botão de iniciar
    botaoJogar.style.display = 'block';
    botaoJogar.textContent = 'JOGAR NOVAMENTE';

    // Resetar power-ups
    atualizarPowerUps();
}

// Inicialização do jogo
document.addEventListener('DOMContentLoaded', function() {
    initParticles();

    // Verificar recorde salvo
    recorde = lerRecorde();
    recordeElement.textContent = recorde;

    // Configurar eventos
    botaoJogar.addEventListener('click', iniciarJogo);
    dicaBtn.addEventListener('click', usarDica);
    pularBtn.addEventListener('click', pularRodada);
});

function iniciarJogo() {
    if (jogoAtivo) return;
    jogoAtivo = true;
    rodadaResolvida = false;
    botaoJogar.style.display = 'none';
    vitorias = 0;
    rodadaAtual = 0;
    dicasDisponiveis = 3;
    pulosDisponiveis = 1;

    contadorElement.textContent = '0';
    mensagemElement.textContent = '';

    proximaRodada();
}

function proximaRodada() {
    if (!jogoAtivo) return;

    rodadaId++;
    rodadaResolvida = false;
    rodadaAtual++;
    contadorElement.textContent = String(rodadaAtual);
    mensagemElement.textContent = `Rodada ${rodadaAtual} - Escolha um portal`;

    // Criar portas (3 a 5 portas baseado na rodada)
    const numPortas = Math.min(3 + Math.floor(rodadaAtual / 3), 5);
    // O alien precisa estar numa porta que existe: antes ele era sorteado
    // de 1 a 5 mesmo com só 3 portas, e aí era impossível perder.
    portaMonstro = Math.floor(Math.random() * numPortas) + 1;
    criarPortas(numPortas);

    // Atualizar power-ups
    atualizarPowerUps();
}

function criarPortas(quantidade) {
    gameContainer.innerHTML = '<div class="portas" id="portasContainer"></div>';
    const portasContainer = document.getElementById('portasContainer');

    for (let i = 1; i <= quantidade; i++) {
        const porta = document.createElement('button');
        porta.type = 'button';
        porta.className = 'porta appear';
        porta.dataset.numero = i;
        porta.textContent = i;
        porta.setAttribute('aria-label', `Portal ${i}`);

        // Efeito de aparecimento sequencial
        porta.style.animationDelay = `${i * 0.1}s`;

        porta.addEventListener('click', () => escolherPorta(i));
        portasContainer.appendChild(porta);
    }
}

function escolherPorta(escolhaJogador) {
    if (!jogoAtivo || rodadaResolvida) return;
    rodadaResolvida = true;
    atualizarPowerUps();
    const id = rodadaId;

    const portas = document.querySelectorAll('.porta');
    portas.forEach(porta => {
        const numeroPorta = parseInt(porta.dataset.numero, 10);

        if (numeroPorta === portaMonstro) {
            porta.classList.add('revelada');
            setTimeout(() => {
                porta.textContent = '';
                porta.innerHTML = '<div class="alien">👾</div>';
            }, 300);
        } else if (numeroPorta === escolhaJogador) {
            porta.classList.add('passou');
        }

        porta.style.pointerEvents = 'none';
    });

    if (escolhaJogador === portaMonstro) {
        // Perdeu
        mensagemElement.innerHTML = `<span style="color: #ff0000">ALIEN ENCONTRADO!</span> Missão falhou na rodada ${rodadaAtual}`;
        jogoAtivo = false;

        // Atualizar recorde se necessário
        if (vitorias > recorde) {
            recorde = vitorias;
            recordeElement.textContent = recorde;
            salvarRecorde(recorde);
            mensagemElement.innerHTML += `<br><span style="color: var(--accent)">NOVO RECORDE: ${recorde}</span>`;
        }

        setTimeout(() => {
            if (id === rodadaId) voltarParaTelaInicial();
        }, 2000);
    } else {
        // Passou
        vitorias++;
        mensagemElement.innerHTML = `<span style="color: #00ff00">PORTAL SEGURO!</span> O alien estava no portal ${portaMonstro}`;

        // Chance de ganhar power-up
        if (Math.random() < 0.3) {
            if (Math.random() < 0.5 && dicasDisponiveis < 5) {
                dicasDisponiveis++;
                mostrarMensagemPowerUp('+1 DICA');
            } else if (pulosDisponiveis < 3) {
                pulosDisponiveis++;
                mostrarMensagemPowerUp('+1 PULO');
            }
        }

        setTimeout(() => {
            if (id === rodadaId && jogoAtivo) proximaRodada();
        }, 2000);
    }
}

function usarDica() {
    if (dicasDisponiveis <= 0 || !jogoAtivo || rodadaResolvida) return;

    dicasDisponiveis--;
    atualizarPowerUps();

    // Revela uma porta que não é a do monstro
    const portas = document.querySelectorAll('.porta:not(.revelada)');
    const portasSeguras = Array.from(portas).filter(p => parseInt(p.dataset.numero, 10) !== portaMonstro);

    if (portasSeguras.length > 0) {
        const randomIndex = Math.floor(Math.random() * portasSeguras.length);
        const portaDica = portasSeguras[randomIndex];

        portaDica.classList.add('dica');
        portaDica.innerHTML = '<div class="safe">✓</div>';
        portaDica.style.pointerEvents = 'none';

        // Remove a dica após 1 segundo — só se a rodada ainda for a mesma
        // e ainda estiver em andamento. Sem isso, a dica podia reativar
        // uma porta depois da rodada já resolvida.
        const id = rodadaId;
        setTimeout(() => {
            if (!portaDica.isConnected || id !== rodadaId || !jogoAtivo || rodadaResolvida) return;
            portaDica.classList.remove('dica');
            portaDica.innerHTML = '';
            portaDica.textContent = portaDica.dataset.numero;
            portaDica.style.pointerEvents = 'auto';
        }, 1000);
    }
}

function pularRodada() {
    if (pulosDisponiveis <= 0 || !jogoAtivo || rodadaResolvida) return;

    pulosDisponiveis--;
    // Invalida os timers da rodada atual para não avançar duas vezes.
    rodadaId++;
    rodadaResolvida = true;
    atualizarPowerUps();

    mensagemElement.innerHTML = `<span style="color: var(--accent)">RODADA PULADA!</span> Preparando próximo portal...`;
    gameContainer.innerHTML = '';

    const id = rodadaId;
    setTimeout(() => {
        if (id === rodadaId && jogoAtivo) proximaRodada();
    }, 1500);
}

function mostrarMensagemPowerUp(mensagem) {
    const powerUpMsg = document.createElement('div');
    powerUpMsg.className = 'powerup-message';
    powerUpMsg.textContent = mensagem;
    document.body.appendChild(powerUpMsg);

    setTimeout(() => {
        powerUpMsg.style.animation = 'fadeOutUp 1s forwards';
        setTimeout(() => powerUpMsg.remove(), 1000);
    }, 500);
}

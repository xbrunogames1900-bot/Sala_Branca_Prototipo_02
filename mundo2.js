// js/mundo2.js
import { GameState, saveProgress, resetPlayerPosition } from './engine.js';
import { playSFX } from './audio.js';
import { setPlayerPosition } from './player.js';

let documentoCriado = false;
let pertoDoDocumento = false;
let documentoAberto = false;

// Variáveis para a Espada e Inimigo
let espadaCriada = false;
let pertoDaEspada = false;
let inimigoCriado = false;

export function initMundo2() {
    console.log("Capítulo 1 - Parte 2: A explorar a realidade (Mundo Plano)...");
    GameState.currentPart = 2;

    // FORÇA O RESET DA POSIÇÃO NO MOTOR (Anula qualquer posição antiga vinda do dreams.js)
    setPlayerPosition(100, 332);

    // FORÇA O SPAWN NO INÍCIO ABSOLUTO DA PARTE 2
    saveProgress('mundo2_inicio', { x: 100, y: 123 });

    GameState.spawnX = 100;
    GameState.spawnY = 123;

    const worldElement = document.getElementById('world');
    if (worldElement) {
        // RESETA A CÂMARA PARA O INÍCIO (0px) - Evita o bug do player invisível
        worldElement.style.left = '0px';
        worldElement.style.transform = 'translateX(0px)';

        // Limpa elementos antigos, mas garante que o player nunca é apagado
        const elements = worldElement.querySelectorAll('div');
        elements.forEach(el => {
            if (el.id !== 'player') {
                el.remove();
            }
        });

        // RECRIA O CHÃO INICIAL, A ESCADA E O CHÃO ELEVADO
        criarMundoCompleto(worldElement);
    }

    // Reposiciona o Marco de forma segura no início do mundo (100px)
    const playerElement = document.getElementById('player');
    if (playerElement) {
        if (playerElement.velocity) {
            playerElement.velocity.y = 0;
            playerElement.velocity.x = 0;
        }
        playerElement.isGrounded = true;

        playerElement.style.display = 'block';
        playerElement.style.visibility = 'visible';
        playerElement.style.position = 'absolute';
        playerElement.style.left = '100px'; 
        playerElement.style.bottom = '123px'; 
        playerElement.style.top = 'auto';
        playerElement.style.zIndex = '407'; // Garante que fica por cima do chão
    } else {
        console.warn("Aviso: Elemento 'player' não encontrado no DOM durante initMundo2!");
    }

    // Cria o documento na posição X = 400px do mundo
    criarDocumentoNoMundo(400);

    // Cria a espada na posição X = 800px (após a escada)
    criarEspadaNoMundo(800);

    // Cria o inimigo na posição X = 1100px
    criarInimigoNoMundo(1100);

    // Cria os blocos invisíveis do sistema de loop e portal da Parte 3
    criarSistemaLoop();

    // Inicia os sistemas de deteção de proximidade
    iniciarSistemaInteracaoDocumento();
    iniciarSistemaInteracaoEspada();
}

function criarMundoCompleto(worldElement) {
    // 1. Chão inicial
    const chaoInicial = document.createElement('div');
    chaoInicial.id = 'ground-part2-inicial';
    chaoInicial.style.position = 'absolute';
    chaoInicial.style.bottom = '0px'; 
    chaoInicial.style.left = '0px';
    chaoInicial.style.width = '700px'; 
    chaoInicial.style.height = '123px'; 
    chaoInicial.style.backgroundColor = '#222222'; 
    chaoInicial.style.borderTop = '3px solid #ffffff'; 
    chaoInicial.style.zIndex = '2';
    worldElement.appendChild(chaoInicial);

    // 2. Escada
    const posXEscada = 700;
    const numDegraus = 6;
    const larguraDegrau = 35;
    const alturaDegrau = 25;
    let alturaTopoEscada = 123;

    for (let i = 0; i < numDegraus; i++) {
        const alturaAtual = 123 + ((i + 1) * alturaDegrau);
        alturaTopoEscada = alturaAtual;

        const degrau = document.createElement('div');
        degrau.className = 'mundo-degrau-solido';
        degrau.style.position = 'absolute';
        degrau.style.bottom = '0px'; 
        degrau.style.left = `${posXEscada + (i * larguraDegrau)}px`;
        degrau.style.width = `${larguraDegrau}px`;
        degrau.style.height = `${alturaAtual}px`; 
        degrau.style.backgroundColor = '#333333';
        degrau.style.borderTop = '3px solid #ffffff';
        degrau.style.borderLeft = '1px solid #555';
        degrau.style.zIndex = '2';

        worldElement.appendChild(degrau);
    }

    // 3. Chão elevado
    const posXFimEscada = posXEscada + (numDegraus * larguraDegrau);
    const chaoElevado = document.createElement('div');
    chaoElevado.id = 'ground-part2-elevado';
    chaoElevado.style.position = 'absolute';
    chaoElevado.style.bottom = '0px'; 
    chaoElevado.style.left = `${posXFimEscada}px`;
    chaoElevado.style.width = '4300px'; 
    chaoElevado.style.height = `${alturaTopoEscada}px`; 
    chaoElevado.style.backgroundColor = '#222222'; 
    chaoElevado.style.borderTop = '3px solid #ffffff'; 
    chaoElevado.style.zIndex = '2';
    
    worldElement.appendChild(chaoElevado);
}

function criarDocumentoNoMundo(posicaoX) {
    const worldElement = document.getElementById('world');
    if (!worldElement || documentoCriado) return;

    const docElement = document.createElement('div');
    docElement.id = 'mundo-documento-1';
    docElement.style.position = 'absolute';
    docElement.style.bottom = '125px'; 
    docElement.style.left = `${posicaoX}px`;
    docElement.style.width = '24px';
    docElement.style.height = '32px';
    docElement.style.backgroundColor = '#f4ecd8'; 
    docElement.style.border = '1px solid #c8b997';
    docElement.style.boxShadow = '0 2px 5px rgba(0,0,0,0.3)';
    docElement.style.zIndex = '5';
    docElement.style.cursor = 'pointer';

    const promptE = document.createElement('div');
    promptE.id = 'prompt-tecla-e';
    promptE.innerText = '[ E ]';
    promptE.style.position = 'absolute';
    promptE.style.top = '-35px';
    promptE.style.left = '50%';
    promptE.style.transform = 'translateX(-50%)';
    promptE.style.fontFamily = 'monospace';
    promptE.style.fontSize = '12px';
    promptE.style.fontWeight = 'bold';
    promptE.style.backgroundColor = '#000000';
    promptE.style.color = '#ffffff';
    promptE.style.padding = '2px 6px';
    promptE.style.borderRadius = '4px';
    promptE.style.display = 'none';
    docElement.appendChild(promptE);

    worldElement.appendChild(docElement);
    documentoCriado = true;
}

function criarEspadaNoMundo(posicaoX) {
    const worldElement = document.getElementById('world');
    if (!worldElement || espadaCriada) return;

    const espadaElement = document.createElement('div');
    espadaElement.id = 'mundo-espada';
    espadaElement.style.position = 'absolute';
    espadaElement.style.bottom = '300px';
    espadaElement.style.left = `${posicaoX}px`;
    espadaElement.style.width = '15px';
    espadaElement.style.height = '40px';
    espadaElement.style.backgroundColor = '#c0c0c0';
    espadaElement.style.border = '1px solid #333';
    espadaElement.style.borderRadius = '2px';
    espadaElement.style.zIndex = '5';

    const promptEspada = document.createElement('div');
    promptEspada.id = 'prompt-tecla-espada';
    promptEspada.innerText = '[ E ] Apanhar Espada';
    promptEspada.style.position = 'absolute';
    promptEspada.style.top = '-35px';
    promptEspada.style.left = '50%';
    promptEspada.style.transform = 'translateX(-50%)';
    promptEspada.style.fontFamily = 'monospace';
    promptEspada.style.fontSize = '11px';
    promptEspada.style.fontWeight = 'bold';
    promptEspada.style.backgroundColor = '#000000';
    promptEspada.style.color = '#ffffff';
    promptEspada.style.padding = '2px 6px';
    promptEspada.style.borderRadius = '4px';
    promptEspada.style.whiteSpace = 'nowrap';
    promptEspada.style.display = 'none';
    espadaElement.appendChild(promptEspada);

    worldElement.appendChild(espadaElement);
    espadaCriada = true;
}

function criarInimigoNoMundo(posicaoX) {
    const worldElement = document.getElementById('world');
    if (!worldElement || inimigoCriado) return;

    const inimigoElement = document.createElement('div');
    inimigoElement.id = 'mundo-inimigo';
    inimigoElement.style.position = 'absolute';
    inimigoElement.style.bottom = '300px';
    inimigoElement.style.left = `${posicaoX}px`;
    inimigoElement.style.width = '30px';
    inimigoElement.style.height = '50px';
    inimigoElement.style.backgroundColor = '#cc0000';
    inimigoElement.style.borderRadius = '4px';
    inimigoElement.style.zIndex = '5';

    worldElement.appendChild(inimigoElement);
    inimigoCriado = true;
}

function criarSistemaLoop() {
    const worldElement = document.getElementById('world');
    if (!worldElement) return;

    // 1. Bloco Invisível de Loop (Logo após o inimigo em 1300px)
    const loopBlock = document.createElement('div');
    loopBlock.id = 'LoopBlock';
    loopBlock.style.position = 'absolute';
    loopBlock.style.bottom = '300px';
    loopBlock.style.left = '1300px';
    loopBlock.style.width = '20px';
    loopBlock.style.height = '100px';
    loopBlock.style.opacity = '0';
    loopBlock.style.zIndex = '5';
    worldElement.appendChild(loopBlock);

    // 2. Bloco Invisível do Portal da Parte 3 (Em 1200px, atrás do LoopBlock)
    const portalParte3 = document.createElement('div');
    portalParte3.id = 'PortalParte3';
    portalParte3.style.position = 'absolute';
    portalParte3.style.bottom = '300px';
    portalParte3.style.left = '1200px';
    portalParte3.style.width = '20px';
    portalParte3.style.height = '100px';
    portalParte3.style.opacity = '0';
    portalParte3.style.zIndex = '5';
    worldElement.appendChild(portalParte3);
}

function iniciarSistemaInteracaoDocumento() {
    const docX = 400;
    const distanciaPermitida = 50; 

    window.addEventListener('keydown', (e) => {
        const teclaDesejada = GameState.settings?.interactButton || 'E';
        
        if ((e.key === teclaDesejada || e.key === teclaDesejada.toLowerCase()) && pertoDoDocumento && !documentoAberto) {
            abrirDocumentoModal();
        } else if ((e.key === 'Escape' || e.key === 'e' || e.key === 'E') && documentoAberto) {
            fecharDocumentoModal();
        }
    });

    function verificarProximidade() {
        const playerElement = document.getElementById('player');
        const promptE = document.getElementById('prompt-tecla-e');

        if (playerElement && promptE && !documentoAberto) {
            const playerX = parseInt(playerElement.style.left) || 0;
            const distancia = Math.abs(playerX - docX);

            if (distancia <= distanciaPermitida) {
                pertoDoDocumento = true;
                promptE.style.display = 'block'; 
            } else {
                pertoDoDocumento = false;
                promptE.style.display = 'none'; 
            }
        }
        requestAnimationFrame(verificarProximidade);
    }
    requestAnimationFrame(verificarProximidade);
}

function iniciarSistemaInteracaoEspada() {
    const espadaX = 800;
    const distanciaPermitida = 50;

    window.addEventListener('keydown', (e) => {
        const teclaDesejada = GameState.settings?.interactButton || 'E';
        if ((e.key === teclaDesejada || e.key === teclaDesejada.toLowerCase()) && pertoDaEspada && !GameState.temEspada) {
            GameState.temEspada = true;
            playSFX('interact');

            const espadaEl = document.getElementById('mundo-espada');
            if (espadaEl) espadaEl.remove();

            console.log("Espada apanhada com sucesso!");
        }
    });

    function verificarProximidadeEspada() {
        const playerElement = document.getElementById('player');
        const promptEspada = document.getElementById('prompt-tecla-espada');

        if (playerElement && promptEspada && !GameState.temEspada) {
            const playerX = parseInt(playerElement.style.left) || 0;
            const distancia = Math.abs(playerX - espadaX);

            if (distancia <= distanciaPermitida) {
                pertoDaEspada = true;
                promptEspada.style.display = 'block';
            } else {
                pertoDaEspada = false;
                promptEspada.style.display = 'none';
            }
        }
        requestAnimationFrame(verificarProximidadeEspada);
    }
    requestAnimationFrame(verificarProximidadeEspada);
}

function abrirDocumentoModal() {
    documentoAberto = true;
    GameState.isCutscenePlaying = true; 
    playSFX('interact');

    const modal = document.getElementById('documento-modal');
    if (modal) modal.remove();

    const novoModal = document.createElement('div');
    novoModal.id = 'documento-modal';
    novoModal.style.position = 'fixed';
    novoModal.style.top = '0';
    novoModal.style.left = '0';
    novoModal.style.width = '100vw';
    novoModal.style.height = '100vh';
    novoModal.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
    novoModal.style.zIndex = '20000';
    novoModal.style.display = 'flex';
    novoModal.style.justifyContent = 'center';
    novoModal.style.alignItems = 'center';
    novoModal.style.flexDirection = 'column';

    const contentorPapel = document.createElement('div');
    contentorPapel.style.width = '400px';
    contentorPapel.style.height = '550px';
    contentorPapel.style.backgroundColor = '#fdfbf7';
    contentorPapel.style.border = '2px solid #333';
    contentorPapel.style.borderRadius = '4px';
    contentorPapel.style.padding = '20px';
    contentorPapel.style.boxShadow = '0 10px 25px rgba(0,0,0,0.5)';
    contentorPapel.style.display = 'flex';
    contentorPapel.style.flexDirection = 'column';
    contentorPapel.style.justifyContent = 'center';
    contentorPapel.style.alignItems = 'center';
    contentorPapel.style.position = 'relative';

    const imgDocumento = document.createElement('img');
    imgDocumento.src = 'imagens/documento1.jpeg'; 
    imgDocumento.style.maxWidth = '100%';
    imgDocumento.style.maxHeight = '85%';
    imgDocumento.style.objectFit = 'contain';
    
    imgDocumento.onerror = () => {
        imgDocumento.style.display = 'none';
        const textoFallback = document.createElement('div');
        textoFallback.innerText = "[ Erro ao carregar: imagens/documento1.jpeg ]";
        textoFallback.style.fontFamily = 'monospace';
        textoFallback.style.textAlign = 'center';
        textoFallback.style.color = '#333';
        contentorPapel.appendChild(textoFallback);
    };

    contentorPapel.appendChild(imgDocumento);

    const instrucaoFechar = document.createElement('div');
    instrucaoFechar.innerText = "Pressiona [ESC] ou [E] para fechar";
    instrucaoFechar.style.marginTop = '15px';
    instrucaoFechar.style.fontFamily = 'monospace';
    instrucaoFechar.style.fontSize = '12px';
    instrucaoFechar.style.color = '#666';
    contentorPapel.appendChild(instrucaoFechar);

    novoModal.appendChild(contentorPapel);
    document.body.appendChild(novoModal);
}

function fecharDocumentoModal() {
    const modal = document.getElementById('documento-modal');
    if (modal) {
        modal.remove();
    }
    documentoAberto = false;
    GameState.isCutscenePlaying = false; 
    playSFX('interact');
}
// js/player.js
import { GameState } from './engine.js';
import { playSFX } from './audio.js';
import { iniciarSonho } from './dreams.js';
import { triggerDreamDistortion } from './animation.js';

let playerX = 100;
let playerY = 332; 
const gravity = 0.6; 
const jumpForce = -10; 
const speed = 4;
const keysPressed = {};

let velocityY = 0; 
let cameraX = 0; 
let dreamTriggerActivated = false; 

// Variável de controlo do loop da Parte 2
let loopTemporalAtivo = false;

const stepAudio = new Audio('sons/dragon-studio-fast-footsteps-on-snow-335509.mp3');
stepAudio.loop = true;

// --- FÍSICA EXCLUSIVA DA PARTE 2 (A tua original intacta) ---
function getGroundParte2(x) {
    const groundPart2Base = 332; 
    const stairStartX = 700;
    const stepWidth = 35;
    const stepHeight = 25;
    const stairSteps = 6;
    const stairEndX = stairStartX + (stairSteps * stepWidth);
    
    const groundYElevado = groundPart2Base - (stairSteps * stepHeight);

    if (x >= stairStartX && x <= stairEndX) {
        const currentStep = Math.floor((x - stairStartX) / stepWidth);
        return groundPart2Base - ((currentStep + 1) * stepHeight);
    }
    
    if (x > stairEndX) {
        return groundYElevado;
    }

    return groundPart2Base;
}

// --- FÍSICA EXCLUSIVA DA PARTE 1 ---
function getGroundParte1(x) {
    const defaultGround = 332; 
    const stairStartX1 = 1200;
    const stepWidth1 = 40;
    const stepHeight1 = 25;
    const stairSteps1 = 5;
    const stairEndX1 = stairStartX1 + (stairSteps1 * stepWidth1);
    const groundYElevado1 = 332 - (stairSteps1 * stepHeight1);

    if (x >= stairStartX1 && x <= stairEndX1) {
        const currentStep = Math.floor((x - stairStartX1) / stepWidth1);
        return 332 - ((currentStep + 1) * stepHeight1);
    }
    
    if (x > stairEndX1) {
        return groundYElevado1;
    }

    return defaultGround;
}

function getCurrentGroundY(x) {
    if (GameState.currentPart === 2) {
        return getGroundParte2(x);
    }
    return getGroundParte1(x);
}

export function initPlayer() {
    loopTemporalAtivo = false;
    
    window.addEventListener('keydown', (e) => {
        if (GameState.isCutscenePlaying) return;

        keysPressed[e.key] = true;
        keysPressed[e.key.toLowerCase()] = true;
        keysPressed[e.code] = true;

        const currentGroundY = getCurrentGroundY(playerX);

        if ((e.code === 'Space' || e.key === ' ' || e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') && playerY >= currentGroundY) {
            velocityY = jumpForce;
        }
    });

    window.addEventListener('keyup', (e) => {
        keysPressed[e.key] = false;
        keysPressed[e.key.toLowerCase()] = false;
        keysPressed[e.code] = false;
    });

    window.addEventListener('mousedown', (e) => {
        if (e.button === 0 && GameState.temEspada && !GameState.isCutscenePlaying) {
            executarAtaqueComEspada();
        }
    });

    requestAnimationFrame(playerLoop);
}

function executarAtaqueComEspada() {
    playSFX('interact'); 
    mostrarDicaAtaque();
    verificarAtaqueInimigo();
}

function mostrarDicaAtaque() {
    let dicaEl = document.getElementById('dica-ataque-ui');
    if (!dicaEl) {
        dicaEl = document.createElement('div');
        dicaEl.id = 'dica-ataque-ui';
        dicaEl.innerText = 'Botão Esquerdo do Mouse para atacar';
        dicaEl.style.position = 'fixed';
        dicaEl.style.bottom = '50px';
        dicaEl.style.left = '50%';
        dicaEl.style.transform = 'translateX(-50%)';
        dicaEl.style.backgroundColor = 'rgba(0, 0, 0, 0.85)';
        dicaEl.style.color = '#fff';
        dicaEl.style.padding = '8px 16px';
        dicaEl.style.fontFamily = 'monospace';
        dicaEl.style.fontSize = '14px';
        dicaEl.style.borderRadius = '5px';
        dicaEl.style.zIndex = '10000';
        document.body.appendChild(dicaEl);

        setTimeout(() => {
            dicaEl.remove();
        }, 3000);
    }
}

function verificarAtaqueInimigo() {
    const inimigoEl = document.getElementById('mundo-inimigo');
    if (!inimigoEl) return;

    const inimigoX = parseInt(inimigoEl.style.left) || 0;
    const distancia = Math.abs(playerX - inimigoX);

    if (distancia <= 75) {
        playSFX('interact');
        inimigoEl.remove();
        console.log("Inimigo derrotado com sucesso!");
    }
}

function playerLoop() {
    if (GameState.isCutscenePlaying) {
        requestAnimationFrame(playerLoop);
        return;
    }

    if (!GameState.currentScreen || GameState.currentScreen === 'game-screen') {
        const moveType = GameState.settings?.movementType || 'WASD'; 

        let movingLeft = false, movingRight = false;
        
        if (moveType === 'WASD') {
            movingLeft = keysPressed['a'] || keysPressed['A'];
            movingRight = keysPressed['d'] || keysPressed['D'];
        } else {
            movingLeft = keysPressed['ArrowLeft'];
            movingRight = keysPressed['ArrowRight'];
        }

        let isMoving = false;
        if (movingLeft) { 
            playerX -= speed; 
            isMoving = true; 
        }
        if (movingRight) { 
            playerX += speed; 
            isMoving = true; 
        }

        velocityY += gravity;
        playerY += velocityY;

        const currentGroundY = getCurrentGroundY(playerX);

        const pitStart = 650;
        const pitEnd = 720;

        if (GameState.currentPart !== 2 && playerX > pitStart && playerX < pitEnd && playerY >= 332) {
            playerX = 100;
            playerY = 332;
            velocityY = 0;
            playSFX('interact');
        } else if (playerY >= currentGroundY) {
            playerY = currentGroundY;
            velocityY = 0;
        }

        // --- LÓGICA DO LOOP RIGOROSAMENTE BLINDADA ---
        if (GameState.currentPart === 2) {
            // Garante que o loop começa desligado no início da fase
            if (playerX < 200) {
                loopTemporalAtivo = false;
            }

            if (!loopTemporalAtivo && playerX >= 1300) {
                loopTemporalAtivo = true;
                console.log("Entraste no loop temporal (LoopBlock ativado)!");
            }

            if (loopTemporalAtivo && playerX >= 1600) {
                playerX = 1320; 
                console.log("A andar em círculos...");
            }

            if (loopTemporalAtivo && playerX <= 1200) {
                loopTemporalAtivo = false;
                ativarTransicaoParte3();
            }
        } else {
            loopTemporalAtivo = false;
        }

        if (GameState.currentPart !== 2) {
            const stairStartX = 1200;
            const stairSteps = 5;
            const stepWidth = 40;
            const endStairX = stairStartX + (stairSteps * stepWidth);
            const dreamTriggerX = endStairX + 10; 

            if (!dreamTriggerActivated && playerX >= dreamTriggerX) {
                dreamTriggerActivated = true;
                triggerDreamDistortion(() => {
                    iniciarSonho();
                });
            }
        }

        playerX = Math.max(10, Math.min(playerX, 3000));

        const halfScreen = 500; 
        if (playerX > halfScreen) {
            cameraX = playerX - halfScreen;
        } else {
            cameraX = 0;
        }

        const volumeGeral = (GameState.settings?.volume !== undefined) ? GameState.settings.volume / 100 : 1;
        stepAudio.volume = volumeGeral;

        if (isMoving && playerY >= currentGroundY && (GameState.settings?.sfxEnabled ?? true) && volumeGeral > 0) {
            if (stepAudio.paused) stepAudio.play().catch(e => {});
        } else {
            stepAudio.pause();
            stepAudio.currentTime = 0;
        }

        updatePlayerPosition();
    }

    requestAnimationFrame(playerLoop);
}

function ativarTransicaoParte3() {
    if (GameState.currentPart !== 2) return;

    GameState.isCutscenePlaying = true;
    
    const loadingScreen = document.createElement('div');
    loadingScreen.id = 'loading-screen-parte3';
    loadingScreen.style.position = 'fixed';
    loadingScreen.style.top = '0';
    loadingScreen.style.left = '0';
    loadingScreen.style.width = '100vw';
    loadingScreen.style.height = '100vh';
    loadingScreen.style.backgroundColor = '#000000';
    loadingScreen.style.color = '#ffffff';
    loadingScreen.style.fontFamily = 'monospace';
    loadingScreen.style.fontSize = '24px';
    loadingScreen.style.display = 'flex';
    loadingScreen.style.justifyContent = 'center';
    loadingScreen.style.alignItems = 'center';
    loadingScreen.style.zIndex = '99999';
    loadingScreen.innerText = 'A Carregar Jogo...';
    
    document.body.appendChild(loadingScreen);

    setTimeout(() => {
        GameState.currentPart = 3;
        loopTemporalAtivo = false;
        loadingScreen.remove();
        GameState.isCutscenePlaying = false;
    }, 2000);
}

function updatePlayerPosition() {
    const element = document.getElementById('player');
    if (!element) return;

    element.style.left = playerX + 'px';
    element.style.top = playerY + 'px';

    const worldElement = document.getElementById('world');
    if (worldElement) {
        worldElement.style.transform = `translateX(${-cameraX}px)`;
    }
}

export function setPlayerPosition(x, y) {
    playerX = x;
    playerY = y;
    velocityY = 0;
    cameraX = 0; 
}
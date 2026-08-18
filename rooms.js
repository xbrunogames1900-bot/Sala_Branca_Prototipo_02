// js/rooms.js
import { GameState } from './engine.js';
import { initMundo } from './mundo.js';

let backgroundAudio = null;

export function initRoomSalaBranca() {
    console.log("A entrar na Sala Branca...");
    
    // 1. Chamar a função que cria o mundo, o chão e o Marco
    initMundo();
    
    // 2. Configurar o tema visual da Sala Branca com salvaguarda
    const visionMode = GameState.settings?.visionMode || 'diurno';
    document.body.className = visionMode === 'noturno' ? 'sala-preta-theme' : 'sala-branca-theme';
    
    // 3. Iniciar som ambiente
    playRoomAudio();
}

function playRoomAudio() {
    const sfxEnabled = GameState.settings?.sfxEnabled ?? true;
    const volume = GameState.settings?.volume ?? 100;

    // Se o som estiver desativado e o volume a zero
    if (!sfxEnabled && volume === 0) return;

    if (!backgroundAudio) {
        backgroundAudio = new Audio();
        backgroundAudio.loop = true;
        // Podes definir o caminho do ficheiro de som ambiente aqui quando o tiveres
        // backgroundAudio.src = 'sons/sala_branca_amb.mp3';
    }
    
    backgroundAudio.volume = volume / 100;
    
    // Tenta reproduzir de forma segura
    backgroundAudio.play().catch(e => {
        console.log("Áudio ambiente aguarda interação do utilizador.");
    });
}
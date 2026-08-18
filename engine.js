// js/engine.js

export const GameState = {
    currentScreen: 'splash-screen', 
    currentPart: 1, // Para controlar a transição de mundos (Parte 1: Normal, Parte 2: Vila)
    isCutscenePlaying: false, // NOVO: Bloqueia o movimento durante a introdução
    settings: {
        volume: 100,
        sfxEnabled: true,
        visionMode: 'diurno', 
        brightness: 100,
        mouseSensitivity: 50,
        interactButton: 'E',
        movementType: 'WASD'
    },
    saveData: {
        hasSave: false,
        checkpoint: 'sala_branca_inicio',
        playerPosition: { x: 100, y: 50 },
        inventory: []
    }
};

// Carregar definições e saves salvos no navegador
export function loadGameData() {
    const savedSettings = localStorage.getItem('sala_branca_settings');
    if (savedSettings) {
        try {
            GameState.settings = JSON.parse(savedSettings);
        } catch (e) {
            console.error("Erro ao carregar configurações:", e);
        }
    }

    const savedProgress = localStorage.getItem('sala_branca_save');
    if (savedProgress) {
        try {
            GameState.saveData = JSON.parse(savedProgress);
        } catch (e) {
            console.error("Erro ao carregar progresso:", e);
        }
    }
    
    applySettingsToEngine();
}

// Guardar definições automaticamente
export function saveSettings() {
    localStorage.setItem('sala_branca_settings', JSON.stringify(GameState.settings));
    applySettingsToEngine();
}

// Guardar progresso do Checkpoint
export function saveProgress(checkpointName, pos) {
    GameState.saveData.hasSave = true;
    GameState.saveData.checkpoint = checkpointName;
    GameState.saveData.playerPosition = pos;
    localStorage.setItem('sala_branca_save', JSON.stringify(GameState.saveData));
}

// NOVA FUNÇÃO: Força o reset da posição do jogador durante transições de cena
export function resetPlayerPosition(x, y) {
    const player = document.getElementById('player');
    if (player) {
        player.style.left = `${x}px`;
        player.style.bottom = `${y}px`;
        // Remove transformações se existirem, para não interferir no cálculo
        player.style.transform = 'none';
    }
    // Atualiza o estado global para garantir consistência
    GameState.saveData.playerPosition = { x: x, y: y };
}

// Aplicar visualmente as definições (Modo Diurno/Noturno e Claridade)
function applySettingsToEngine() {
    const body = document.body;
    
    if (GameState.settings.visionMode === 'noturno') {
        body.className = 'sala-preta-theme';
    } else {
        body.className = 'sala-branca-theme';
    }

    const container = document.getElementById('game-container');
    if (container) {
        container.style.filter = `brightness(${GameState.settings.brightness}%)`;
    }
}

// Mudar de Ecrã no Jogo
export function switchScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.add('hidden');
    });

    const target = document.getElementById(screenId);
    if (target) {
        target.classList.remove('hidden');
        GameState.currentScreen = screenId;
    }
}
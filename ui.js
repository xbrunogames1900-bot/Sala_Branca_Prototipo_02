// js/ui.js
import { GameState, switchScreen, saveSettings, saveProgress } from './engine.js';
import { playSFX } from './audio.js';
import { initRoomSalaBranca } from './rooms.js';
import { startNewGame } from './main.js'; // NOVO: Importa a função de início com cutscene

export function initUI() {
    // Carregar dados salvos no início
    loadUIValues();

    // 1. Transição da Tela Inicial para o Menu Principal
    const splashScreen = document.getElementById('splash-screen');
    const goToMenu = () => {
        playSFX('interact');
        switchScreen('main-menu');
        window.removeEventListener('keydown', goToMenu);
        if (splashScreen) splashScreen.removeEventListener('click', goToMenu);
    };
    
    if (splashScreen) {
        splashScreen.addEventListener('click', goToMenu);
    }
    window.addEventListener('keydown', (e) => {
        // Só muda do splash se estivermos na tela inicial
        if (GameState.currentScreen === 'splash-screen' || !GameState.currentScreen) {
            goToMenu();
        }
    });

    // 2. Botão NEW GAME (Integrado com a Cutscene)
    const btnNewGame = document.getElementById('btn-new-game');
    if (btnNewGame) {
        btnNewGame.addEventListener('click', () => {
            playSFX('interact');
            if (GameState.saveData.hasSave) {
                const confirmNew = confirm("Tem a certeza que deseja iniciar um novo jogo? O progresso anterior será perdido.");
                if (!confirmNew) return;
            }
            
            // Resetar save e iniciar na Sala Branca
            localStorage.removeItem('sala_branca_save');
            GameState.saveData.hasSave = false;
            
            // Criar checkpoint inicial
            saveProgress('sala_branca_inicio', { x: 100, y: 50 });
            
            // Mudar para o ecrã de jogo e disparar a cutscene inicial do main.js
            switchScreen('game-screen');
            initRoomSalaBranca();
            startNewGame(); 

            console.log("Novo jogo iniciado com cinemática de introdução.");
        });
    }

    // 3. Botão CONTINUAR GAME
    const btnContinue = document.getElementById('btn-continue');
    if (btnContinue) {
        btnContinue.addEventListener('click', () => {
            playSFX('interact');
            if (!GameState.saveData.hasSave) {
                alert("Nenhum jogo guardado encontrado.");
                return;
            }
            
            switchScreen('game-screen');
            initRoomSalaBranca();
            console.log("Jogo continuado a partir do checkpoint:", GameState.saveData.checkpoint);
        });
    }

    // 4. Botão DEFINIÇÕES
    const btnSettings = document.getElementById('btn-settings');
    if (btnSettings) {
        btnSettings.addEventListener('click', () => {
            playSFX('interact');
            switchScreen('settings-menu');
        });
    }

    // 5. Botão Voltar ao Menu nas Definições
    const btnBackMenu = document.getElementById('btn-back-menu');
    if (btnBackMenu) {
        btnBackMenu.addEventListener('click', () => {
            playSFX('interact');
            switchScreen('main-menu');
        });
    }

    // 6. Configurar Interatividade dos Inputs de Definições
    setupSettingsListeners();
}

// Carregar valores atuais para os elementos visuais das definições
function loadUIValues() {
    const setVal = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.value = val;
    };
    const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.innerText = val;
    };
    const setCheck = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.checked = val;
    };

    setVal('range-volume', GameState.settings.volume);
    setText('val-volume', GameState.settings.volume);

    setCheck('check-sfx', GameState.settings.sfxEnabled);
    
    setVal('select-vision', GameState.settings.visionMode);
    
    setVal('range-brightness', GameState.settings.brightness);
    setText('val-brightness', GameState.settings.brightness);

    setVal('range-mouse', GameState.settings.mouseSensitivity);
    setText('val-mouse', GameState.settings.mouseSensitivity);

    setVal('select-interact', GameState.settings.interactButton);
    setVal('select-movement', GameState.settings.movementType);
}

// Ouvir alterações nas definições e salvá-las automaticamente
function setupSettingsListeners() {
    // Volume
    const volRange = document.getElementById('range-volume');
    if (volRange) {
        volRange.addEventListener('input', (e) => {
            GameState.settings.volume = e.target.value;
            const valVol = document.getElementById('val-volume');
            if (valVol) valVol.innerText = e.target.value;
            saveSettings();
        });
    }

    // Efeitos Sonoros
    const sfxCheck = document.getElementById('check-sfx');
    if (sfxCheck) {
        sfxCheck.addEventListener('change', (e) => {
            GameState.settings.sfxEnabled = e.target.checked;
            saveSettings();
        });
    }

    // Modo de Visão (Diurno / Noturno)
    const visionSelect = document.getElementById('select-vision');
    if (visionSelect) {
        visionSelect.addEventListener('change', (e) => {
            GameState.settings.visionMode = e.target.value;
            document.body.className = e.target.value === 'noturno' ? 'sala-preta-theme' : 'sala-branca-theme';
            saveSettings();
        });
    }

    // Claridade
    const brightRange = document.getElementById('range-brightness');
    if (brightRange) {
        brightRange.addEventListener('input', (e) => {
            GameState.settings.brightness = e.target.value;
            const valBright = document.getElementById('val-brightness');
            if (valBright) valBright.innerText = e.target.value;
            saveSettings();
        });
    }

    // Sensibilidade do Rato
    const mouseRange = document.getElementById('range-mouse');
    if (mouseRange) {
        mouseRange.addEventListener('input', (e) => {
            GameState.settings.mouseSensitivity = e.target.value;
            const valMouse = document.getElementById('val-mouse');
            if (valMouse) valMouse.innerText = e.target.value;
            saveSettings();
        });
    }

    // Botão de Interação
    const interactSelect = document.getElementById('select-interact');
    if (interactSelect) {
        interactSelect.addEventListener('change', (e) => {
            GameState.settings.interactButton = e.target.value;
            saveSettings();
        });
    }

    // Tipo de Movimento
    const moveSelect = document.getElementById('select-movement');
    if (moveSelect) {
        moveSelect.addEventListener('change', (e) => {
            GameState.settings.movementType = e.target.value;
            saveSettings();
        });
    }
}
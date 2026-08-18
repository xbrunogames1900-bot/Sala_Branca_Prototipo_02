// js/audio.js
import { GameState } from './engine.js';

let bgMusic = null;

export function initAudio() {
    if (!bgMusic) {
        bgMusic = new Audio();
        bgMusic.src = 'sons/lesiakower-oversimplified-alarm-clock-113180.mp3';
        bgMusic.loop = true;
    }
    updateAudioSettings();

    const unlockAudio = () => {
        if (bgMusic && bgMusic.paused && GameState.settings.sfxEnabled) {
            bgMusic.play().catch(e => console.log("Aguardando interação para tocar áudio."));
        }
        window.removeEventListener('click', unlockAudio);
        window.removeEventListener('keydown', unlockAudio);
    };

    window.addEventListener('click', unlockAudio);
    window.addEventListener('keydown', unlockAudio);
}

export function updateAudioSettings() {
    if (!bgMusic) return;

    const volumeGeral = GameState.settings.volume / 100;
    const sfxLigado = GameState.settings.sfxEnabled;

    if (sfxLigado && volumeGeral > 0) {
        bgMusic.volume = volumeGeral;
        bgMusic.play().catch(() => {});
    } else {
        bgMusic.pause();
    }
}

// Função exportada para os passos e cliques
export function playSFX(type) {
    if (!GameState.settings.sfxEnabled || GameState.settings.volume == 0) return;

    const sfx = new Audio();
    sfx.volume = GameState.settings.volume / 100;

    if (type === 'step') {
        sfx.src = 'sons/dragon-studio-fast-footsteps-on-snow-335509.mp3';
    } else if (type === 'interact') {
        sfx.src = 'sons/49447089-game-start-317318.mp3';
    }

    sfx.play().catch(e => {});
}
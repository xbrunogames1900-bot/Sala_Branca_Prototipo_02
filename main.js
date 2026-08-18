// js/main.js
import { loadGameData } from './engine.js';
import { initUI } from './ui.js';
import { initInput } from './input.js';
import { initRoomSalaBranca } from './rooms.js';
import { initPlayer } from './player.js';
import { initAudio } from './audio.js'; 
import { initMundo } from './mundo.js';
import { iniciarCutscene } from './cutcene.js';

document.addEventListener('DOMContentLoaded', () => {
    console.log("Sala Branca: A carregar sistemas iniciais...");
    
    // Carrega definições e dados guardados do armazenamento local
    loadGameData();
    
    // Inicializa o sistema de som
    initAudio();
    
    // Inicializa a interface de menus e controlos
    initUI();
    initInput();
    
    // Inicializa os elementos estáticos da sala branca inicial
    initRoomSalaBranca();
    
    console.log("Sala Branca: Sistemas prontos para iniciar.");
});

/**
 * Função global chamada pelo botão "New Game" na UI (`ui.js`)
 */
export function startNewGame() {
    console.log("A iniciar novo jogo... A carregar mundo e cutscene.");
    
    // Inicializa o mundo e o jogador (ficam prontos em segundo plano)
    initMundo();
    initPlayer();
    
    // Dispara a cutscene com as 3 memórias e o despertar do Marco
    iniciarCutscene(() => {
        console.log("Cutscene concluída. Controlo total entregue ao jogador!");
    });
}
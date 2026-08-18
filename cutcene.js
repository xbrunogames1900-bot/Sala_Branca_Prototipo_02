// js/cutscene.js
import { GameState } from './engine.js';

export function iniciarCutscene(onComplete) {
    console.log("A iniciar cinemática inicial...");

    // 1. Criar o contentor principal da cutscene (ecrã preto de fundo)
    const cutsceneContainer = document.createElement('div');
    cutsceneContainer.id = 'cutscene-container';
    cutsceneContainer.style.position = 'fixed';
    cutsceneContainer.style.top = '0';
    cutsceneContainer.style.left = '0';
    cutsceneContainer.style.width = '100vw';
    cutsceneContainer.style.height = '100vh';
    cutsceneContainer.style.backgroundColor = '#000000';
    cutsceneContainer.style.zIndex = '10000';
    cutsceneContainer.style.display = 'flex';
    cutsceneContainer.style.justifyContent = 'center';
    cutsceneContainer.style.alignItems = 'center';
    cutsceneContainer.style.flexDirection = 'column';
    cutsceneContainer.style.fontFamily = 'monospace';
    cutsceneContainer.style.color = '#ffffff';

    // 2. Sprite/Visual do Marco deitado (inicialmente na horizontal)
    const marcoVisual = document.createElement('div');
    marcoVisual.id = 'cutscene-marco';
    marcoVisual.style.width = '48px';
    marcoVisual.style.height = '32px'; // Invertido para parecer deitado
    marcoVisual.style.backgroundColor = '#ffffff';
    marcoVisual.style.transition = 'transform 1.5s ease, height 1.5s ease';
    marcoVisual.style.transform = 'rotate(90deg)'; // Deitado
    cutsceneContainer.appendChild(marcoVisual);

    // 3. Caixa de texto / Visão da Memória
    const memoryBox = document.createElement('div');
    memoryBox.id = 'cutscene-memory';
    memoryBox.style.position = 'absolute';
    memoryBox.style.bottom = '150px';
    memoryBox.style.fontSize = '18px';
    memoryBox.style.letterSpacing = '1px';
    memoryBox.style.textAlign = 'center';
    memoryBox.style.opacity = '0';
    memoryBox.style.transition = 'opacity 0.5s ease';
    cutsceneContainer.appendChild(memoryBox);

    document.body.appendChild(cutsceneContainer);

    // O jogador fica totalmente imóvel durante a cutscene (bloqueamos o input no GameState)
    GameState.isCutscenePlaying = true;

    // --- SEQUÊNCIA DAS MEMÓRIAS (1 a 3 segundos cada) ---
    const memorias = [
        { texto: "Memória I: Correr... fugir de algo invisível...", duracao: 3000 },
        { texto: "Memória II: Um grito... alguém a desvanecer...", duracao: 3000 },
        { texto: "Memória III: A Terra... consumida pelo vazio...", duracao: 3000 }
    ];

    let index = 0;

    function mostrarProximaMemoria() {
        if (index < memorias.length) {
            memoryBox.innerText = memorias[index].texto;
            memoryBox.style.opacity = '1';

            setTimeout(() => {
                memoryBox.style.opacity = '0';
                index++;
                setTimeout(mostrarProximaMemoria, 500); // Pequena pausa entre memórias
            }, memorias[index].duracao);
        } else {
            // Fim das memórias: Marco acorda e levanta-se levemente
            memoryBox.innerText = "Marco desperta...";
            memoryBox.style.opacity = '1';

            // Animação de levantar (volta a ficar na vertical)
            marcoVisual.style.transform = 'rotate(0deg)';
            marcoVisual.style.height = '48px';
            marcoVisual.style.width = '32px';

            setTimeout(() => {
                // Desvanece a cutscene e devolve o controlo
                cutsceneContainer.style.transition = 'opacity 1.5s ease';
                cutsceneContainer.style.opacity = '0';

                setTimeout(() => {
                    cutsceneContainer.remove();
                    GameState.isCutscenePlaying = false; // Devolve os controlos ao jogador!
                    if (onComplete) onComplete();
                    console.log("Cutscene terminada. Controlo entregue ao jogador.");
                }, 1500);

            }, 2000);
        }
    }

    // Começa a primeira memória após 1 segundo deitado
    setTimeout(mostrarProximaMemoria, 1000);
}
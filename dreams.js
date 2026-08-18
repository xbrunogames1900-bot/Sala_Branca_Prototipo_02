// js/dreams.js
import { initMundo } from './mundo.js';
import { GameState } from './engine.js';
import { playSFX } from './audio.js';
import { initMundo2 } from './mundo2.js'; 
import { setPlayerPosition } from './player.js';

export function iniciarSonho() {
    console.log("A entrar no Sonho da Vila...");

    const overlay = document.createElement('div');
    overlay.id = 'dream-loading-overlay';
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100vw';
    overlay.style.height = '100vh';
    overlay.style.backgroundColor = '#ffffff';
    overlay.style.zIndex = '9999';
    overlay.style.display = 'flex';
    overlay.style.justifyContent = 'center';
    overlay.style.alignItems = 'center';
    overlay.style.flexDirection = 'column';
    overlay.style.fontFamily = 'monospace';
    overlay.style.fontSize = '24px';
    overlay.style.color = '#000000';
    overlay.style.textAlign = 'center'; 
    overlay.style.transition = 'opacity 1.5s ease';

    overlay.innerHTML = `
        <p>A Carregar Jogo...</p>
        <div style="font-size: 14px; margin-top: 10px; color: #555;">O sonho começa...</div>
    `;

    document.body.appendChild(overlay);

    setTimeout(() => {
        GameState.currentPart = 2; 
        initMundo(2);            
        construirVilaDoSonho();
        posicionarMarcoNoSonho();

        overlay.style.opacity = '0';
        setTimeout(() => { overlay.remove(); }, 1500);

        setTimeout(() => {
            voltarAoMundoNormal();
        }, 10000);

    }, 5000);
}

function construirVilaDoSonho() {
    const worldElement = document.getElementById('world');
    if (!worldElement) return;

    const dreamTitle = document.createElement('div');
    dreamTitle.innerText = "— VILA DO SONHO —";
    dreamTitle.style.position = 'absolute';
    dreamTitle.style.left = '300px';
    dreamTitle.style.top = '150px';
    dreamTitle.style.fontFamily = 'monospace';
    dreamTitle.style.fontSize = '20px';
    dreamTitle.style.color = '#000000';
    dreamTitle.style.letterSpacing = '2px';
    dreamTitle.style.zIndex = '6';
    worldElement.appendChild(dreamTitle);

    const posicoesCasas = [400, 700, 1100, 1500, 1900];
    posicoesCasas.forEach((posx) => {
        const casa = document.createElement('div');
        casa.style.position = 'absolute';
        casa.style.bottom = '120px';
        casa.style.left = `${posx}px`;
        casa.style.width = '100px';
        casa.style.height = '120px';
        casa.style.border = '3px solid #000000';
        casa.style.backgroundColor = '#ffffff';
        casa.style.zIndex = '6';

        const porta = document.createElement('div');
        porta.style.position = 'absolute';
        porta.style.bottom = '0px';
        porta.style.left = '35px';
        porta.style.width = '30px';
        porta.style.height = '50px';
        porta.style.backgroundColor = '#000000';
        casa.appendChild(porta);

        worldElement.appendChild(casa);
    });
}

function posicionarMarcoNoSonho() {
    const playerElement = document.getElementById('player');
    if (playerElement) {
        playerElement.style.left = '100px';
        playerElement.style.top = '332px'; 
    }
}

function voltarAoMundoNormal() {
    const reloadOverlay = document.createElement('div');
    reloadOverlay.style.position = 'fixed';
    reloadOverlay.style.top = '0';
    reloadOverlay.style.left = '0';
    reloadOverlay.style.width = '100vw';
    reloadOverlay.style.height = '100vh';
    reloadOverlay.style.backgroundColor = '#ffffff';
    reloadOverlay.style.zIndex = '9999';
    reloadOverlay.style.display = 'flex';
    reloadOverlay.style.justifyContent = 'center';
    reloadOverlay.style.alignItems = 'center';
    reloadOverlay.style.flexDirection = 'column';
    reloadOverlay.style.fontFamily = 'monospace';
    reloadOverlay.style.fontSize = '24px';
    reloadOverlay.style.color = '#000000';
    reloadOverlay.style.textAlign = 'center'; 
    reloadOverlay.style.transition = 'opacity 1.5s ease';

    reloadOverlay.innerHTML = `
        <p>A Carregar Jogo...</p>
        <div style="font-size: 14px; margin-top: 10px; color: #555;">A regressar à realidade...</div>
    `;

    document.body.appendChild(reloadOverlay);

    setTimeout(() => {
        // CHAMA APENAS O INITMUNDO2, QUE JÁ FAZ O RESET CORRETO DE TUDO!
        initMundo2(); 

        reloadOverlay.style.opacity = '0';
        setTimeout(() => { 
            reloadOverlay.remove(); 
            
            iniciarMonologoRealidade(() => {
                console.log("Monólogo da Parte 2 concluído. Controlo entregue ao jogador!");
            });

        }, 1500);

        console.log("Marco regressou ao mundo normal plano e Parte 2 iniciada!");
    }, 3000);
}

function iniciarMonologoRealidade(onComplete) {
    GameState.isCutscenePlaying = true; 

    const falas = [
        "O que foi isto?",
        "Que vila era aquela?",
        "Onde estou?",
        "O que aconteceu?",
        "Onde estão as pessoas?"
    ];

    let index = 0;

    const dialogBox = document.createElement('div');
    dialogBox.id = 'marco-dialog';
    dialogBox.style.position = 'fixed';
    dialogBox.style.bottom = '50px';
    dialogBox.style.left = '50%';
    dialogBox.style.transform = 'translateX(-50%)';
    dialogBox.style.width = '60%';
    dialogBox.style.padding = '20px';
    dialogBox.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
    dialogBox.style.color = '#ffffff';
    dialogBox.style.fontFamily = 'monospace';
    dialogBox.style.fontSize = '18px';
    dialogBox.style.textAlign = 'center';
    dialogBox.style.border = '2px solid #ffffff';
    dialogBox.style.borderRadius = '8px';
    dialogBox.style.zIndex = '10000';
    document.body.appendChild(dialogBox);

    function mostrarProximaFala() {
        if (index < falas.length) {
            dialogBox.innerText = `Marco: "${falas[index]}"`;
            playSFX('interact'); 
            index++;
            setTimeout(mostrarProximaFala, 2500);
        } else {
            dialogBox.remove();
            GameState.isCutscenePlaying = false; 
            if (onComplete) onComplete();
        }
    }

    setTimeout(mostrarProximaFala, 800);
}
// js/mundo.js

export function initMundo(part = 1) {
    const worldElement = document.getElementById('world');
    if (!worldElement) return;

    // Garantir que o mundo tem a largura correta para o side-scrolling (3000px)
    worldElement.style.width = '3000px';
    worldElement.style.height = '500px';
    worldElement.style.position = 'absolute';
    worldElement.style.left = '0px';
    worldElement.style.top = '0px';
    worldElement.style.backgroundColor = '#ffffff';

    // Limpar o conteúdo anterior do mundo para evitar duplicações
    worldElement.innerHTML = '';

    // 1. Título na Sala
    const titulo = document.createElement('h1');
    titulo.innerText = part === 1 ? 'SALA BRANCA' : 'SALA BRANCA - CAPÍTULO 1 (PARTE 2)';
    titulo.style.position = 'absolute';
    titulo.style.left = '50px';
    titulo.style.top = '30px';
    titulo.style.fontFamily = 'monospace';
    worldElement.appendChild(titulo);

    if (part === 1) {
        // --- PARTE 1: Com buraco, escada sólida e chão elevado no topo ---

        // 2. Chão Parte 1 (Do pixel 0 até aos 650px)
        const chao1 = document.createElement('div');
        chao1.className = 'floor-part';
        chao1.style.position = 'absolute';
        chao1.style.bottom = '0px';
        chao1.style.left = '0px';
        chao1.style.width = '650px';
        chao1.style.height = '120px';
        chao1.style.backgroundColor = '#000000';
        chao1.style.zIndex = '5';
        worldElement.appendChild(chao1);

        // O BURACO FICA VAZIO AQUI (entre 650px e 720px)

        // 3. Chão Parte 2 (Dos 720px até ao início da escada nos 1200px)
        const stairStartX = 1200;
        const chao2 = document.createElement('div');
        chao2.className = 'floor-part';
        chao2.style.position = 'absolute';
        chao2.style.bottom = '0px';
        chao2.style.left = '720px';
        chao2.style.width = `${stairStartX - 720}px`;
        chao2.style.height = '120px';
        chao2.style.backgroundColor = '#000000';
        chao2.style.zIndex = '5';
        worldElement.appendChild(chao2);

        // 4. Escada com Degraus SÓLIDOS (Preenchidos por baixo até ao chão)
        const stairSteps = 5;
        const stepWidth = 40;
        const stepHeight = 25;

        for (let i = 0; i < stairSteps; i++) {
            const degrau = document.createElement('div');
            degrau.className = 'floor-part stair-step';
            degrau.style.position = 'absolute';
            degrau.style.bottom = '0px'; // Preenche desde o fundo do ecrã (0px)
            degrau.style.left = `${stairStartX + (i * stepWidth)}px`;
            degrau.style.width = `${stepWidth}px`;
            // A altura vai desde o fundo até ao topo do respetivo degrau
            degrau.style.height = `${120 + ((i + 1) * stepHeight)}px`; 
            degrau.style.backgroundColor = '#000000';
            degrau.style.zIndex = '5';
            worldElement.appendChild(degrau);
        }

        // 5. Chão Elevado após a escada (continua na altura do último degrau até aos 3000px)
        const endStairX = stairStartX + (stairSteps * stepWidth);
        const alturaChaoElevado = 120 + (stairSteps * stepHeight); // Altura total do topo da escada

        const chaoElevado = document.createElement('div');
        chaoElevado.className = 'floor-part';
        chaoElevado.style.position = 'absolute';
        chaoElevado.style.bottom = '0px';
        chaoElevado.style.left = `${endStairX}px`;
        chaoElevado.style.width = `${3000 - endStairX}px`;
        chaoElevado.style.height = `${alturaChaoElevado}px`;
        chaoElevado.style.backgroundColor = '#000000';
        chaoElevado.style.zIndex = '5';
        worldElement.appendChild(chaoElevado);

        // 6. Zona do Sonho no Topo da Escada (Trigger / Parede Invisível)
        const dreamTrigger = document.createElement('div');
        dreamTrigger.id = 'dream-trigger';
        dreamTrigger.style.position = 'absolute';
        dreamTrigger.style.bottom = `${alturaChaoElevado}px`;
        dreamTrigger.style.left = `${endStairX + 10}px`;
        dreamTrigger.style.width = '20px'; // Largura da parede invisível
        dreamTrigger.style.height = '80px';
        dreamTrigger.style.backgroundColor = 'transparent'; 
        dreamTrigger.style.zIndex = '6';
        worldElement.appendChild(dreamTrigger);

    } else {
        // --- PARTE 2: Mundo limpo ---
        const chaoLimpo = document.createElement('div');
        chaoLimpo.className = 'floor-part';
        chaoLimpo.style.position = 'absolute';
        chaoLimpo.style.bottom = '0px';
        chaoLimpo.style.left = '0px';
        chaoLimpo.style.width = '3000px';
        chaoLimpo.style.height = '120px';
        chaoLimpo.style.backgroundColor = '#000000';
        chaoLimpo.style.zIndex = '5';
        worldElement.appendChild(chaoLimpo);
    }

    // 7. Reposicionar o Jogador
    let playerElement = document.getElementById('player');
    if (!playerElement) {
        playerElement = document.createElement('div');
        playerElement.id = 'player';
        playerElement.className = 'sprite';
    }
    
    playerElement.style.width = '32px';
    playerElement.style.height = '48px';
    playerElement.style.position = 'absolute';
    playerElement.style.backgroundColor = '#000000';
    playerElement.style.zIndex = '10';
    playerElement.style.display = 'block';
    playerElement.style.visibility = 'visible';
    
    playerElement.style.left = '0px';
    playerElement.style.top = '332px';
    
    worldElement.appendChild(playerElement);
}
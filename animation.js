// js/animation.js

export function triggerDreamDistortion(callback) {
    const gameScreen = document.getElementById('game-screen') || document.body;
    
    // Adiciona uma classe de animação de abanão ou efeito glitch
    gameScreen.classList.add('dream-distort');

    // Após 1 segundo de efeito, executa o próximo passo (ecrã branco de carregamento)
    setTimeout(() => {
        gameScreen.classList.remove('dream-distort');
        if (callback) callback();
    }, 1000);
}
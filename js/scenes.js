// ======================================
// ELEMENTOS
// ======================================

const unlockBtn = document.getElementById("unlockBtn");
const passwordInput = document.getElementById("passwordInput");
const statusOutput = document.getElementById("statusOutput");

const scenes = document.querySelectorAll(".scene");

const nextButtons =
    document.querySelectorAll(".nextBtn");

const glitchOverlay =
    document.getElementById("glitchOverlay");

const resultText =
    document.getElementById("resultText");

const migoBtn =
    document.getElementById("migoBtn");

const vidaBtn =
    document.getElementById("vidaBtn");

// ======================================
// CENA ATUAL
// ======================================

let currentScene = 1;

// ======================================
// TRANSIÇÃO DE INTRO PARA CORAÇÃO
// ======================================

function moveToHeartScene() {

    const introScene = document.getElementById("introScene");

    if (introScene) {

        introScene.style.opacity = "0";
        introScene.style.transform = "scale(0.95)";

    }

    setTimeout(() => {

        showScene("scene1");

        const introScene = document.getElementById("introScene");
        if (introScene) {
            introScene.classList.remove("active");
        }

    }, 800);

}

// ======================================
// TROCA DE CENAS
// ======================================

function hideAllScenes() {

    scenes.forEach(scene => {

        scene.classList.remove("active");

    });

}

function showScene(sceneId) {

    hideAllScenes();

    const scene =
        document.getElementById(sceneId);

    if (scene) {

        scene.classList.add("active");

    }

}

// ======================================
// GLITCH VHS
// ======================================

function playGlitchTransition(callback) {

    glitchOverlay.classList.add(
        "glitch-active"
    );

    document.body.classList.add(
        "pulse-filter"
    );

    setTimeout(() => {

        document.body.style.transform =
            "scale(1.02)";

    }, 120);

    setTimeout(() => {

        document.body.style.transform =
            "scale(0.98)";

    }, 260);

    setTimeout(() => {

        document.body.style.transform =
            "scale(1)";

    }, 420);

    setTimeout(() => {

        if (typeof callback === "function") {

            callback();

        }

    }, 900);

    setTimeout(() => {

        glitchOverlay.classList.remove(
            "glitch-active"
        );

        document.body.classList.remove(
            "pulse-filter"
        );

    }, 1200);

}

// ======================================
// REWIND VHS
// ======================================

function rewindEffect() {

    glitchOverlay.classList.add(
        "glitch-active"
    );

    let rewind = document.createElement("div");

    rewind.innerHTML =
        "◀◀ REWINDING SIGNAL";

    rewind.style.position = "fixed";
    rewind.style.top = "50%";
    rewind.style.left = "50%";
    rewind.style.transform =
        "translate(-50%, -50%)";

    rewind.style.fontSize = "2rem";
    rewind.style.color = "#ff69b4";
    rewind.style.textShadow =
        "0 0 20px #ff69b4";

    rewind.style.zIndex = "9999";

    document.body.appendChild(rewind);

    setTimeout(() => {

        rewind.remove();

    }, 1800);

}

// ======================================
// ATO 1 -> ATO 2
// ======================================

function unlockHeartPanel() {

    const value = passwordInput?.value.trim();

    if (statusOutput) {
        statusOutput.textContent = value ?
            "VERIFICANDO SENHA..." :
            "DIGITE A SENHA";
    }

    if (unlockBtn) {
        unlockBtn.disabled = true;
    }

    setTimeout(() => {

        if (statusOutput) {
            statusOutput.textContent = "ACESSO CONCEDIDO.";
        }

        rewindEffect();

        playGlitchTransition(() => {

            showScene("scene2");

            currentScene = 2;

            if (typeof playTrack === "function") {

                playTrack("automaticamente");

            }

        });

    }, 900);

}

if (unlockBtn) {
    unlockBtn.addEventListener("click", unlockHeartPanel);
}

if (passwordInput) {
    passwordInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            unlockHeartPanel();
        }
    });
}

// ======================================
// BOTÕES CONTINUAR
// ======================================

nextButtons.forEach(button => {

    button.addEventListener("click", () => {

        const nextScene =
            button.dataset.next;

        playGlitchTransition(() => {

            showScene(nextScene);

            switch(nextScene) {

                case "scene3":

                    if(typeof playTrack === "function") {

                        playTrack("iris");

                    }

                break;

                case "scene4":

                    if(typeof playTrack === "function") {

                        playTrack(
                            "cintura"
                        );

                    }

                break;

                case "scene5":

                    if(typeof playTrack === "function") {

                        playTrack(
                            "chicago"
                        );

                    }

                break;

            }

        });

    });

});

// ======================================
// BOTÃO MIGO
// ======================================

migoBtn.addEventListener("click", () => {

    playGlitchTransition(() => {

        showScene("resultScene");

        resultText.innerHTML = `

            

            <br>

            seremos amigos ta bem, migos best e pa

            <br><br>

            independente do que acontecer,
            eu precisava te contar tudo isso tlgd, segurar n e legal

            <br><br>

            e continuo tendo um carinho
            enorme por você :)

        `;

    });

});

// ======================================
// BOTÃO VIDA
// ======================================

vidaBtn.addEventListener("click", () => {

    playGlitchTransition(() => {

        showScene("resultScene");

        resultText.innerHTML = `

            <h1>ebaaa</h1>

            <br>

            você merece tudo de bom e eu tô aqui pra fazer valer

            <br><br>


        `;

    });

});

// ======================================
// BOTÃO VIDA
// ======================================

vidaBtn.addEventListener("click", () => {

    playGlitchTransition(() => {

        showScene("resultScene");

        resultText.innerHTML = `

            <h1>OBAAAA</h1>

            <br>

            bota pra fude aninha

            <br><br>

            deus abencoe esse relacionamento

            <br><br>

            eu gosto de você

            <br><br>

            você gosta de mim

            <br><br>

            e agora da pra gente c assumir ne?
            botar nome ali no pronome e pa e tals e muito xamego

        `;

        setTimeout(() => {

            resultText.innerHTML += `

                <br><br><br>

                <span style="
                    color:#ff69b4;
                    font-size:2.5rem;
                    text-shadow:
                    0 0 20px #ff69b4;
                ">
                    
                    
                </span>

                <br><br>

                <small>
                    (vc e mt gostosa, eu tava tentando ser
                    romântico até agora, mas foi fofinho vai)
                </small>

            `;

        }, 3500);

    });

});

// ======================================
// EFEITO GLITCH ALEATÓRIO
// ======================================

setInterval(() => {

    const chance =
        Math.random();

    if(chance < 0.20) {

        glitchOverlay.classList.add(
            "glitch-active"
        );

        setTimeout(() => {

            glitchOverlay.classList.remove(
                "glitch-active"
            );

        }, 120);

    }

}, 5000);

// ======================================
// TECLA ESPAÇO
// ======================================

document.addEventListener(
    "keydown",
    (event) => {

        if(event.code === "Space") {

            event.preventDefault();

        }

    }
);

// ======================================
// ENTRADA
// ======================================

window.addEventListener(
    "load",
    () => {

        showScene("scene1");

        if(typeof playTrack === "function") {

            playTrack("angel");

        }

    }
);
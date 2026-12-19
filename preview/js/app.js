// PROJECT GT v1.1
// BMW F46 220i - Entwicklungsmodus

const DEMO_MODE = true;

// Uhrzeit
const clockEl = document.getElementById("clock");

function updateClock() {
    if (clockEl) {
        clockEl.textContent = new Date().toLocaleTimeString(
            "de-DE",
            { hour: "2-digit", minute: "2-digit" }
        );
    }
}

updateClock();
setInterval(updateClock, 1000);

// Navigation
document.querySelectorAll("[data-screen]").forEach(button => {
    button.addEventListener("click", () => {
        const target = document.getElementById(button.dataset.screen);
        if (!target) return;

        document.querySelectorAll(".screen").forEach(screen => {
            screen.classList.remove("active");
        });

        target.classList.add("active");
    });
});

// Entwicklungsmodus sichtbar kennzeichnen
if (DEMO_MODE) {
    const label = document.createElement("div");
    label.textContent = "DEMO MODE | NO VEHICLE CONNECTION";

    Object.assign(label.style, {
        position: "fixed",
        top: "8px",
        left: "50%",
        transform: "translateX(-50%)",
        background: "#a65300",
        color: "#fff",
        padding: "6px 14px",
        borderRadius: "8px",
        fontSize: "13px",
        fontWeight: "bold",
        zIndex: "50",
        pointerEvents: "none"
    });

    document.body.appendChild(label);
}

// Drehzahl-Demonstration
function updateDemoRPM() {
    if (!DEMO_MODE) return;

    const rpm = 2000 + Math.floor(Math.random() * 3000);

    const rpmVal = document.getElementById("rpmVal");
    const telemetryRPM = document.getElementById("trpm");
    const rpmArc = document.getElementById("rpmArc");

    if (rpmVal) rpmVal.textContent = rpm;
    if (telemetryRPM) telemetryRPM.textContent = rpm;

    if (rpmArc) {
        rpmArc.style.strokeDashoffset =
            597 - (rpm / 7000) * 450;
    }
}

updateDemoRPM();
setInterval(updateDemoRPM, 1000);

// =====================================
// PROJECT GT - AI CONTROL
// Version 1.1
// =====================================

const aiInput = document.getElementById("aiInput");
const aiSend = document.getElementById("aiSend");
const aiResponse = document.getElementById("aiResponse");
const aiStatus = document.getElementById("aiStatus");

// KI befindet sich noch im Entwicklungsmodus
if (aiStatus) {
    aiStatus.textContent = "KI-Status: Demo-Modus";
}

function sendAIMessage() {
    if (!aiInput || !aiResponse) return;

    const message = aiInput.value.trim();

    if (!message) return;

    // Nachrichtenverlauf beim ersten Aufruf vorbereiten
    if (!aiResponse.dataset.chatReady) {
        aiResponse.textContent = "";
        aiResponse.dataset.chatReady = "true";
        aiResponse.style.maxHeight = "220px";
        aiResponse.style.overflowY = "auto";
    }

    function addMessage(sender, text, color) {
        const bubble = document.createElement("div");

        bubble.style.background = color;
        bubble.style.padding = "12px";
        bubble.style.marginBottom = "10px";
        bubble.style.borderRadius = "12px";
        bubble.style.whiteSpace = "pre-wrap";
        bubble.style.overflowWrap = "anywhere";

        const title = document.createElement("strong");
        title.textContent = sender;

        const content = document.createElement("div");
        content.textContent = text;
        content.style.marginTop = "6px";

        const time = document.createElement("small");
        time.textContent = new Date().toLocaleTimeString(
            "de-DE",
            { hour: "2-digit", minute: "2-digit" }
        );
        time.style.display = "block";
        time.style.marginTop = "6px";
        time.style.opacity = "0.7";

        bubble.append(title, content, time);
        aiResponse.appendChild(bubble);
        aiResponse.scrollTop = aiResponse.scrollHeight;
    }

    addMessage("DU", message, "#12375b");

    addMessage(
        "BMW AI CONTROL",
        "Deine Nachricht wurde empfangen.\n" +
        "Die echte KI-Verbindung ist noch nicht eingerichtet.",
        "#17243b"
    );

    aiInput.value = "";
}


    if (!aiInput || !aiResponse) return;

    const message = aiInput.value.trim();

    if (!message) {
        aiResponse.textContent =
            "Bitte gib zuerst eine Frage ein.";
        return;
    }

    // Noch keine echte KI-Verbindung
    aiResponse.textContent =
        "Deine Frage: " + message +
        "\n\nBMW AI Control hat deine Eingabe erkannt. " +
        "Die Verbindung zu ChatGPT und Ollama " +
        "wird in einer späteren Version eingerichtet.";

    aiResponse.style.whiteSpace = "pre-line";

    aiInput.value = "";
}

if (aiSend) {
    aiSend.addEventListener("click", sendAIMessage);
}

if (aiInput) {
    aiInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            sendAIMessage();
        }
    });
}

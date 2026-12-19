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

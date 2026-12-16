
const input = document.getElementById("binaryInput");
const form = document.getElementById("binaryForm");
const runButton = document.getElementById("runButton");

const stateDisplay = document.getElementById("state");
const bitsDisplay = document.getElementById("bits");
const finalStateDisplay = document.getElementById("finalState");
const resultDisplay = document.getElementById("result");
const errorDisplay = document.getElementById("error");
const stepsDisplay = document.getElementById("steps");

const packageBox = document.getElementById("package");
const allowGate = document.getElementById("allowGate");
const rejectGate = document.getElementById("rejectGate");

const screenInput = document.getElementById("screenInput");
const screenState = document.getElementById("screenState");
const screenBits = document.getElementById("screenBits");
const screenFinal = document.getElementById("screenFinal");
const screenResult = document.getElementById("screenResult");
const diagramStatus = document.getElementById("diagramStatus");

const acceptedCountDisplay = document.getElementById("acceptedCount");
const rejectedCountDisplay = document.getElementById("rejectedCount");
const totalCountDisplay = document.getElementById("totalCount");
const acceptanceRateDisplay = document.getElementById("acceptanceRate");
const acceptanceBar = document.getElementById("acceptanceBar");
const rateSummary = document.getElementById("rateSummary");
const historyBody = document.getElementById("historyBody");

const resetStatsButton = document.getElementById("resetStatsButton");
const resetSystemButton = document.getElementById("resetSystemButton");
const presentationButton = document.getElementById("presentationButton");

const exampleButtons = document.querySelectorAll(".example-btn");

const transitions = {
    q0: { "0": "q0", "1": "q1" },
    q1: { "0": "q2", "1": "q0" },
    q2: { "0": "q1", "1": "q2" }
};

const BIT_DELAY = 2000;
const GATE_DELAY = 600;
const TRAVEL_DELAY = 2500;

// Keep the package clear of the control panel.
const PACKAGE_START_LEFT = "28%";

let acceptedCount = 0;
let rejectedCount = 0;
let recentHistory = [];
let currentRun = 0;
let presentationMode = false;

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function setProcessing(processing) {
    runButton.disabled = processing;

    exampleButtons.forEach(button => {
        button.disabled = processing;
    });

    runButton.textContent = processing
        ? "Processing..."
        : "▶ Run DFA";
}

function updateState(state) {
    stateDisplay.textContent = state;

    document.querySelectorAll("#dfaDiagram .dfa-state")
        .forEach(circle => circle.classList.remove("active"));

    const circle = document.getElementById("state-" + state);

    if (circle) {
        circle.classList.add("active");
    }

    diagramStatus.textContent = "Current DFA state: " + state;
    screenState.textContent = state;
}

function resetFactory(binary = "") {
    allowGate.classList.remove("open");
    rejectGate.classList.remove("open");

    packageBox.style.transition = "none";
    packageBox.style.left = PACKAGE_START_LEFT;
    packageBox.textContent = binary || "—";

    // Apply the initial position before restoring movement animation.
    void packageBox.offsetWidth;

    packageBox.style.transition =
        "left " + (TRAVEL_DELAY / 1000) + "s ease-in-out";
}

function updateStatistics() {
    const total = acceptedCount + rejectedCount;

    const rate = total === 0
        ? 0
        : (acceptedCount / total) * 100;

    acceptedCountDisplay.textContent = acceptedCount;
    rejectedCountDisplay.textContent = rejectedCount;
    totalCountDisplay.textContent = total;
    acceptanceRateDisplay.textContent = rate.toFixed(1) + "%";

    acceptanceBar.style.width = rate + "%";

    rateSummary.textContent =
        acceptedCount + " accepted / " + rejectedCount + " rejected";
}

function renderHistory() {
    historyBody.replaceChildren();

    if (recentHistory.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 4;
        cell.className = "empty-history";
        cell.textContent = "No completed inputs yet.";

        row.appendChild(cell);
        historyBody.appendChild(row);
        return;
    }

    recentHistory.forEach(item => {
        const row = document.createElement("tr");

        const binaryCell = document.createElement("td");
        binaryCell.textContent = item.binary;

        const stateCell = document.createElement("td");
        stateCell.textContent = item.finalState;

        const decimalCell = document.createElement("td");
        decimalCell.textContent = item.decimal;

        const decisionCell = document.createElement("td");
        const badge = document.createElement("span");

        badge.className = "decision-badge " +
            (item.accepted ? "accepted" : "rejected");

        badge.textContent = item.accepted ? "ACCEPTED" : "REJECTED";

        decisionCell.appendChild(badge);

        row.append(
            binaryCell,
            stateCell,
            decimalCell,
            decisionCell
        );

        historyBody.appendChild(row);
    });
}

function recordResult(binary, finalState, accepted) {
    if (accepted) {
        acceptedCount++;
    } else {
        rejectedCount++;
    }

    recentHistory.unshift({
        binary,
        finalState,
        decimal: BigInt("0b" + binary).toString(),
        accepted
    });

    recentHistory = recentHistory.slice(0, 5);

    updateStatistics();
    renderHistory();
}

async function sendPackage(accepted, runNumber) {
    if (runNumber !== currentRun) return;

    const factory = document.querySelector(".factory");
    const factoryRect = factory.getBoundingClientRect();

    const selectedGate = accepted ? allowGate : rejectGate;
    const gateRect = selectedGate.getBoundingClientRect();

    const packageWidth = packageBox.offsetWidth;

    // Calculate the destination from the gate's actual screen position.
    const targetLeft =
        gateRect.left -
        factoryRect.left +
        gateRect.width / 2 -
        packageWidth / 2;

    selectedGate.classList.add("open");

    await sleep(GATE_DELAY);

    if (runNumber !== currentRun) return;

    packageBox.style.left = targetLeft + "px";

    await sleep(TRAVEL_DELAY);
}

async function runDFA() {
    if (runButton.disabled) return;

    const binary = input.value.trim();

    errorDisplay.textContent = "";

    if (binary.length === 0) {
        errorDisplay.textContent = "Please enter a binary number.";
        return;
    }

    if (!/^[01]+$/.test(binary)) {
        errorDisplay.textContent =
            "Invalid input! Enter only 0 and 1.";
        return;
    }

    const runNumber = ++currentRun;

    setProcessing(true);
    resetFactory(binary);

    resultDisplay.textContent = "Processing...";
    resultDisplay.style.color = "#2563eb";

    finalStateDisplay.textContent = "-";
    bitsDisplay.textContent = "";

    screenInput.textContent = binary;
    screenBits.textContent = "-";
    screenFinal.textContent = "-";
    screenResult.textContent = "Processing...";
    screenResult.style.color = "#a8d6ff";

    stepsDisplay.replaceChildren();

    let currentState = "q0";
    updateState(currentState);

    const startMessage = document.createElement("p");
    startMessage.textContent = "Start state: q0 (remainder 0)";
    stepsDisplay.appendChild(startMessage);

    for (let i = 0; i < binary.length; i++) {
        if (runNumber !== currentRun) return;

        const bit = binary[i];
        const previousState = currentState;

        currentState = transitions[currentState][bit];

        const processedBits = binary.substring(0, i + 1);

        bitsDisplay.textContent = processedBits;
        screenBits.textContent = processedBits;

        updateState(currentState);

        const step = document.createElement("div");
        step.className = "step";
        step.textContent =
            "Step " + (i + 1) +
            ": Read bit " + bit +
            " — " + previousState + " → " + currentState;

        stepsDisplay.appendChild(step);

        await sleep(BIT_DELAY);
    }

    if (runNumber !== currentRun) return;

    const accepted = currentState === "q0";

    finalStateDisplay.textContent = currentState;
    screenFinal.textContent = currentState;

    if (accepted) {
        resultDisplay.textContent = "ACCEPTED — Divisible by 3";
        resultDisplay.style.color = "#15803d";

        screenResult.textContent = "ACCEPTED";
        screenResult.style.color = "#22c55e";
    } else {
        resultDisplay.textContent = "REJECTED — Not divisible by 3";
        resultDisplay.style.color = "#dc2626";

        screenResult.textContent = "REJECTED";
        screenResult.style.color = "#f87171";
    }

    const finalMessage = document.createElement("p");
    const heading = document.createElement("strong");

    heading.textContent =
        "Final decision: " + (accepted ? "ACCEPTED" : "REJECTED");

    finalMessage.appendChild(heading);
    finalMessage.appendChild(document.createElement("br"));
    finalMessage.appendChild(
        document.createTextNode(
            "Final state: " + currentState +
            ". Remainder: " + currentState[1] + "."
        )
    );

    stepsDisplay.appendChild(finalMessage);

    recordResult(binary, currentState, accepted);

    await sendPackage(accepted, runNumber);

    if (runNumber === currentRun) {
        setProcessing(false);
    }
}

function resetSystem() {
    // Invalidate any animation that is still running.
    currentRun++;

    setProcessing(false);

    input.value = "";
    errorDisplay.textContent = "";

    stateDisplay.textContent = "q0";
    bitsDisplay.textContent = "-";
    finalStateDisplay.textContent = "-";

    resultDisplay.textContent = "Waiting";
    resultDisplay.style.color = "#2563eb";

    screenInput.textContent = "-";
    screenState.textContent = "q0";
    screenBits.textContent = "-";
    screenFinal.textContent = "-";
    screenResult.textContent = "Waiting";
    screenResult.style.color = "#a8d6ff";

    document.querySelectorAll("#dfaDiagram .dfa-state")
        .forEach(circle => circle.classList.remove("active"));

    const q0 = document.getElementById("state-q0");

    if (q0) {
        q0.classList.add("active");
    }

    diagramStatus.textContent = "Initial state: q0";

    resetFactory("");

    stepsDisplay.textContent =
        "Enter a binary number and click Run DFA to begin.";

    input.focus();
}

function resetStatistics() {
    acceptedCount = 0;
    rejectedCount = 0;
    recentHistory = [];

    updateStatistics();
    renderHistory();
}

async function togglePresentationMode() {
    presentationMode = !presentationMode;

    document.body.classList.toggle(
        "presentation-mode",
        presentationMode
    );

    presentationButton.textContent = presentationMode
        ? "✕ Exit Presentation"
        : "⛶ Presentation Mode";

    if (presentationMode) {
        try {
            if (!document.fullscreenElement) {
                await document.documentElement.requestFullscreen();
            }
        } catch (error) {
            console.info("Using presentation layout without fullscreen.");
        }
    } else {
        try {
            if (document.fullscreenElement) {
                await document.exitFullscreen();
            }
        } catch (error) {
            console.info("Could not exit fullscreen automatically.");
        }
    }
}

document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && presentationMode) {
        presentationMode = false;
        document.body.classList.remove("presentation-mode");

        presentationButton.textContent = "⛶ Presentation Mode";
    }
});

form.addEventListener("submit", event => {
    event.preventDefault();
    runDFA();
});

exampleButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (runButton.disabled) return;

        input.value = button.dataset.binary;
        runDFA();
    });
});

resetSystemButton.addEventListener("click", resetSystem);
resetStatsButton.addEventListener("click", resetStatistics);
presentationButton.addEventListener("click", togglePresentationMode);

updateStatistics();
renderHistory();
resetSystem();

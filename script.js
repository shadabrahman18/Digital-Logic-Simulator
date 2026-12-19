"use strict";

// =====================================
// DIGITAL LOGIC SIMULATOR
// =====================================

let currentGate = "AND";
let inputA = 0;
let inputB = 0;

// HTML ELEMENTS

const gateCards = document.querySelectorAll(".gate-card");
const binaryButtons = document.querySelectorAll(".binary-btn");

const simTitle = document.getElementById("simTitle");
const gateSymbol = document.getElementById("gateSymbol");

const gateTypeLabel = document.querySelector(".gate-type");

const displayA = document.getElementById("displayA");
const displayB = document.getElementById("displayB");

const output = document.getElementById("output");
const outputStatus = document.getElementById("outputStatus");

const inputBBox = document.getElementById("inputBBox");
const expression = document.getElementById("expression");

const tableHead = document.getElementById("tableHead");
const tableBody = document.getElementById("tableBody");

const infoTitle = document.getElementById("infoTitle");
const infoIcon = document.getElementById("infoIcon");
const gateInfo = document.getElementById("gateInfo");

const resetBtn = document.getElementById("resetBtn");

// =====================================
// GATE INFORMATION
// =====================================

const gateDetails = {

    AND: {
        expression: "Y = A · B",
        symbol: "A·B",
        description:
            "AND Gate produces HIGH (1) output only when both inputs are HIGH (1). If any input is 0, the output will be 0."
    },

    OR: {
        expression: "Y = A + B",
        symbol: "A+B",
        description:
            "OR Gate produces HIGH (1) output when at least one input is HIGH (1). The output is 0 only when both inputs are 0."
    },

    NOT: {
        expression: "Y = <span class='overline'>A</span>",
        symbol: "A̅",
        description:
            "NOT Gate is an inverter. It produces the opposite of its input. When input is 0, output is 1 and vice versa."
    },

    NAND: {
        expression: "Y = <span class='overline'>(A · B)</span>",
        symbol: "NAND",
        description:
            "NAND Gate is the complement of AND Gate. Its output is 0 only when both inputs are 1. It is a universal logic gate."
    },

    NOR: {
        expression: "Y = <span class='overline'>(A + B)</span>",
        symbol: "NOR",
        description:
            "NOR Gate is the complement of OR Gate. It produces output 1 only when both inputs are 0. It is also a universal gate."
    },

    XOR: {
        expression: "Y = A ⊕ B",
        symbol: "A⊕B",
        description:
            "XOR Gate produces output 1 when the two inputs are different. When both inputs are the same, output is 0."
    },

    XNOR: {
        expression: "Y = <span class='overline'>(A ⊕ B)</span>",
        symbol: "XNOR",
        description:
            "XNOR Gate produces output 1 when both inputs are the same. It produces output 0 when the inputs are different."
    }

};

// =====================================
// LOGIC CALCULATION ENGINE
// =====================================

function calculateOutput(gate, a, b) {

    switch (gate) {

        case "AND": return a & b;
        case "OR": return a | b;
        case "NOT": return 1 - a;
        case "NAND": return 1 - (a & b);
        case "NOR": return 1 - (a | b);
        case "XOR": return a ^ b;
        case "XNOR": return 1 - (a ^ b);

        default: return 0;
    }

}

// =====================================
// GENERATE LOGIC GATE SVG
// =====================================

function generateGateSVG(gate) {

    const isNot = gate === "NOT";
    const isNand = gate === "NAND";
    const isNor = gate === "NOR";
    const isXor = gate === "XOR";
    const isXnor = gate === "XNOR";

    const isExclusive = isXor || isXnor;

    let body = "";
    let inputs = "";
    let outputPart = "";

    const inputEndX =
        isExclusive ? 110 :
        (gate === "OR" || isNor) ? 131 :
        (isNot || gate === "AND" || isNand) ? 121 :
        125;

    if (isNot) {

        inputs = `
            <line class="gate-wire"
                x1="30" y1="95"
                x2="${inputEndX}" y2="95"/>

            <text class="signal-label-svg"
                x="17" y="95">A</text>
        `;

    } else {

        inputs = `
            <line class="gate-wire"
                x1="30" y1="65"
                x2="${inputEndX}" y2="65"/>

            <line class="gate-wire"
                x1="30" y1="125"
                x2="${inputEndX}" y2="125"/>

            <text class="signal-label-svg"
                x="17" y="65">A</text>

            <text class="signal-label-svg"
                x="17" y="125">B</text>
        `;

    }

    if (gate === "AND" || isNand) {

        body = `
            <path class="gate-body"
                d="
                    M125 45
                    L165 45
                    A50 50 0 0 1 165 145
                    L125 145
                    Z
                "/>
        `;

    }

    else if (gate === "OR" || isNor) {

        body = `
            <path class="gate-body"
                d="
                    M125 45
                    Q155 95 125 145
                    Q190 145 245 95
                    Q190 45 125 45
                    Z
                "/>
        `;

    }

    else if (isExclusive) {

        body = `
            <path class="gate-body"
                d="
                    M125 45
                    Q155 95 125 145
                    Q190 145 245 95
                    Q190 45 125 45
                    Z
                "/>

            <path class="gate-body"
                d="
                    M105 45
                    Q135 95 105 145
                "/>
        `;

    }

    else if (isNot) {

        body = `
            <path class="gate-body"
                d="
                    M125 45
                    L125 145
                    L225 95
                    Z
                "/>
        `;

    }

    if (isNot) {

        outputPart = `
            <circle class="gate-bubble"
                cx="233" cy="95" r="8"/>

            <line class="gate-wire"
                x1="245" y1="95"
                x2="330" y2="95"/>
        `;

    }

    else if (isNand) {

        outputPart = `
            <circle class="gate-bubble"
                cx="223" cy="95" r="8"/>

            <line class="gate-wire"
                x1="235" y1="95"
                x2="330" y2="95"/>
        `;

    }

    else if (isNor || isXnor) {

        outputPart = `
            <circle class="gate-bubble"
                cx="253" cy="95" r="8"/>

            <line class="gate-wire"
                x1="264" y1="95"
                x2="330" y2="95"/>
        `;

    }

    else if (gate === "AND") {

        outputPart = `
            <line class="gate-wire"
                x1="219" y1="95"
                x2="330" y2="95"/>
        `;

    }

    else if (gate === "OR" || isXor) {

        outputPart = `
            <line class="gate-wire"
                x1="250" y1="95"
                x2="330" y2="95"/>
        `;

    }

    return `
        <svg
            viewBox="0 0 355 190"
            width="100%"
            height="190"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="${gate} logic gate diagram">

            ${body}
            ${inputs}
            ${outputPart}

            <text class="signal-label-svg"
                x="340" y="95">Y</text>

        </svg>
    `;

}

// =====================================
// UPDATE GATE SYMBOL
// =====================================

function updateGateSymbol(gate) {

    gateSymbol.innerHTML = generateGateSVG(gate);

}

// =====================================
// UPDATE BINARY BUTTONS
// =====================================

function updateBinaryButtons() {

    binaryButtons.forEach(button => {

        const input = button.dataset.input;
        const value = Number(button.dataset.value);

        const selectedValue =
            input === "A" ? inputA : inputB;

        button.classList.toggle(
            "active",
            value === selectedValue
        );

    });

}

// =====================================
// UPDATE SIMULATOR
// =====================================

function updateSimulator() {

    const result = calculateOutput(
        currentGate,
        inputA,
        inputB
    );

    simTitle.textContent =
        currentGate + " Gate Simulator";

    updateGateSymbol(currentGate);

    if (gateTypeLabel) {
        gateTypeLabel.textContent =
            currentGate + " GATE";
    }

    displayA.textContent = inputA;
    displayB.textContent = inputB;

    inputBBox.style.display =
        currentGate === "NOT" ? "none" : "block";

    output.textContent = result;

    outputStatus.textContent =
        result === 1 ? "HIGH STATE" : "LOW STATE";

    outputStatus.style.color =
        result === 1 ? "#35d69b" : "#8493aa";

    output.style.color =
        result === 1 ? "#35d69b" : "#dce8f7";

    expression.innerHTML =
        gateDetails[currentGate].expression;

    infoTitle.textContent =
        currentGate + " Gate";

    infoIcon.textContent =
        gateDetails[currentGate].symbol;

    gateInfo.textContent =
        gateDetails[currentGate].description;

    updateBinaryButtons();

    generateTruthTable();

}

// =====================================
// GENERATE TRUTH TABLE
// =====================================

function generateTruthTable() {

    tableBody.innerHTML = "";

    if (currentGate === "NOT") {

        tableHead.innerHTML = `
            <tr>
                <th>INPUT A</th>
                <th>OUTPUT Y</th>
            </tr>
        `;

        for (let a = 0; a <= 1; a++) {

            const result = calculateOutput("NOT", a, 0);

            const row = document.createElement("tr");

            if (a === inputA) {
                row.classList.add("current-row");
            }

            row.innerHTML = `
                <td>${a}</td>
                <td>${result}</td>
            `;

            tableBody.appendChild(row);

        }

    } else {

        tableHead.innerHTML = `
            <tr>
                <th>INPUT A</th>
                <th>INPUT B</th>
                <th>OUTPUT Y</th>
            </tr>
        `;

        for (let a = 0; a <= 1; a++) {

            for (let b = 0; b <= 1; b++) {

                const result = calculateOutput(
                    currentGate, a, b
                );

                const row = document.createElement("tr");

                if (a === inputA && b === inputB) {
                    row.classList.add("current-row");
                }

                row.innerHTML = `
                    <td>${a}</td>
                    <td>${b}</td>
                    <td>${result}</td>
                `;

                tableBody.appendChild(row);

            }

        }

    }

}

// =====================================
// SELECT LOGIC GATE
// =====================================

gateCards.forEach(card => {

    card.addEventListener("click", () => {

        currentGate = card.dataset.gate;

        gateCards.forEach(item => {
            item.classList.remove("selected");
        });

        card.classList.add("selected");

        updateSimulator();

    });

});

// =====================================
// SELECT INPUT 0 OR 1
// =====================================

binaryButtons.forEach(button => {

    button.addEventListener("click", () => {

        const input = button.dataset.input;
        const value = Number(button.dataset.value);

        if (input === "A") {
            inputA = value;
        } else {
            inputB = value;
        }

        updateSimulator();

    });

});

// =====================================
// RESET SIMULATOR
// =====================================

resetBtn.addEventListener("click", () => {

    inputA = 0;
    inputB = 0;

    updateSimulator();

});

// =====================================
// NAVIGATION ACTIVE STATE + SCROLL SPY
// =====================================

const navLinks = document.querySelectorAll(".nav-link");

const dashboardLink =
    document.querySelector('.nav-link[href="#dashboard"]');

const navSections = [];

navLinks.forEach(link => {

    const href = link.getAttribute("href");

    if (!href || !href.startsWith("#")) {
        return;
    }

    if (href === "#dashboard" || href === "#information") {
        return;
    }

    const section = document.querySelector(href);

    if (section) {

        navSections.push({
            link: link,
            section: section
        });

    }

});

// =====================================
// UPDATE ACTIVE NAVIGATION
// =====================================

function setActiveNav(activeLink) {

    navLinks.forEach(item => {
        item.classList.remove("active");
    });

    if (activeLink) {
        activeLink.classList.add("active");
    }

}

// =====================================
// CLICK NAVIGATION
// =====================================

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        setActiveNav(link);

    });

});

// =====================================
// IMPROVED SCROLL SPY
// =====================================

let scrollTicking = false;

function updateScrollNavigation() {

    const scrollY = window.scrollY;
    const viewportHeight = window.innerHeight;

    const documentHeight =
        document.documentElement.scrollHeight;

    // DASHBOARD

    if (scrollY <= 80) {

        setActiveNav(dashboardLink);
        scrollTicking = false;
        return;

    }

    // PAGE BOTTOM DETECTION

    if (
        scrollY + viewportHeight >= documentHeight - 10
    ) {

        const informationLink =
            document.querySelector(
                '.nav-link[href="#information"]'
            );

        if (informationLink) {
            setActiveNav(informationLink);
        }

        scrollTicking = false;
        return;

    }

    // SECTION POSITION DETECTION

    const detectionPoint = viewportHeight * 0.30;

    let activeLink = dashboardLink;

    navSections.forEach(item => {

        const sectionRect =
            item.section.getBoundingClientRect();

        if (sectionRect.top <= detectionPoint) {
            activeLink = item.link;
        }

    });

    // GATE INFORMATION DETECTION

    const informationSection =
        document.getElementById("information");

    const informationLink =
        document.querySelector(
            '.nav-link[href="#information"]'
        );

    if (informationSection && informationLink) {

        const infoRect =
            informationSection.getBoundingClientRect();

        if (
            infoRect.top <= detectionPoint &&
            infoRect.bottom > detectionPoint
        ) {

            activeLink = informationLink;

        }

    }

    setActiveNav(activeLink);

    scrollTicking = false;

}

// =====================================
// SCROLL EVENT
// =====================================

window.addEventListener("scroll", () => {

    if (!scrollTicking) {

        scrollTicking = true;

        window.requestAnimationFrame(
            updateScrollNavigation
        );

    }

}, { passive: true });

// =====================================
// INITIAL DETECTION
// =====================================

window.addEventListener("load", updateScrollNavigation);

window.addEventListener("resize", updateScrollNavigation);

updateScrollNavigation();

// =====================================
// START APPLICATION
// =====================================

updateSimulator();
updateScrollNavigation();

console.log(
    "Digital Logic Simulator Started Successfully!"
);

"use strict";

// =====================================
// DIGITAL LOGIC SIMULATOR
// =====================================

// Default Values

let currentGate = "AND";
let inputA = 0;
let inputB = 0;


// HTML Elements

const gateCards = document.querySelectorAll(".gate-card");
const binaryButtons = document.querySelectorAll(".binary-btn");

const simTitle = document.getElementById("simTitle");
const logicSymbol = document.getElementById("logicSymbol");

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
        expression: "Y = A̅",
        symbol: "A̅",
        description:
            "NOT Gate is an inverter. It produces the opposite of its input. When input is 0, output is 1 and vice versa."
    },

    NAND: {
        expression: "Y = (A · B)̅",
        symbol: "NAND",
        description:
            "NAND Gate is the complement of AND Gate. Its output is 0 only when both inputs are 1. It is a universal logic gate."
    },

    NOR: {
        expression: "Y = (A + B)̅",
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
        expression: "Y = (A ⊕ B)̅",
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

        case "AND":
            return a & b;

        case "OR":
            return a | b;

        case "NOT":
            return 1 - a;

        case "NAND":
            return 1 - (a & b);

        case "NOR":
            return 1 - (a | b);

        case "XOR":
            return a ^ b;

        case "XNOR":
            return 1 - (a ^ b);

        default:
            return 0;
    }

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

    // Update Heading

    simTitle.textContent =
        currentGate + " Gate Simulator";

    // Update Gate Symbol

    logicSymbol.textContent = currentGate;

    // Update Inputs

    displayA.textContent = inputA;
    displayB.textContent = inputB;

    // Hide Input B for NOT Gate

    inputBBox.style.display =
        currentGate === "NOT" ? "none" : "block";

    // Update Output

    output.textContent = result;

    outputStatus.textContent =
        result === 1 ? "HIGH STATE" : "LOW STATE";

    outputStatus.style.color =
        result === 1 ? "#35d69b" : "#8493aa";

    output.style.color =
        result === 1 ? "#35d69b" : "#dce8f7";

    // Update Boolean Expression

    expression.textContent =
        gateDetails[currentGate].expression;

    // Update Information

    infoTitle.textContent =
        currentGate + " Gate";

    infoIcon.textContent =
        gateDetails[currentGate].symbol;

    gateInfo.textContent =
        gateDetails[currentGate].description;

    // Update Buttons

    updateBinaryButtons();

    // Update Truth Table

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

            const result = calculateOutput(
                "NOT", a, 0
            );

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
// NAVIGATION ACTIVE STATE
// =====================================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// =====================================
// START APPLICATION
// =====================================

updateSimulator();

console.log("Digital Logic Simulator Started Successfully!");
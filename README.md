# 🚀 DFA Conveyor Sorting System

An interactive web-based simulation that demonstrates the practical application of a **Deterministic Finite Automaton (DFA)** in an automated conveyor sorting system.

## 📌 Project Overview

The DFA Conveyor Sorting System is a mini-project developed as part of the **Theory of Computation** course.

The system simulates an automated conveyor belt where packages are represented by binary numbers. A DFA processes each binary input and determines whether the corresponding decimal number is divisible by 3.

Based on the DFA's final state:
- **ACCEPT:** Packages representing binary numbers divisible by 3 are directed through the ACCEPT gate.
- **REJECT:** Packages representing binary numbers not divisible by 3 are directed through the REJECT gate.

The project provides a visual and interactive way to understand how finite automata work in real-world-inspired applications.

## 🎯 Objectives

- Understand the practical implementation of Deterministic Finite Automata.
- Design a DFA that accepts binary numbers divisible by 3.
- Visualize state transitions for each input symbol.
- Simulate an automated conveyor belt sorting mechanism.
- Demonstrate the connection between theoretical computation and practical applications.

## ⚙️ DFA Design

The system uses a DFA that accepts binary strings whose numerical values are divisible by 3.

**Formal Definition:**

DFA = (Q, Σ, δ, q₀, F)

Where:

- Q = {q₀, q₁, q₂}
- Σ = {0, 1}
- q₀ = Initial state
- F = {q₀} (Final/Accepting state)
- δ = Transition function

### State Representation

| State | Meaning |
|---|---|
| q₀ | Remainder 0 |
| q₁ | Remainder 1 |
| q₂ | Remainder 2 |

### Transition Table

| Current State | Input 0 | Input 1 |
|---|---|---|
| q₀ | q₀ | q₁ |
| q₁ | q₂ | q₀ |
| q₂ | q₁ | q₂ |

**Acceptance Condition:**

If the DFA finishes processing the binary input in state q₀, the package is accepted. Otherwise, it is rejected.

## ✨ Features

- **Interactive Conveyor Belt:** Animated packages move along a simulated conveyor.
- **DFA Visualization:** Displays the three states and their transitions.
- **Step-by-Step Processing:** Shows how the DFA changes states for each binary digit.
- **Binary Input Validation:** Accepts only valid binary strings containing 0s and 1s.
- **Automated Sorting:** Directs accepted and rejected packages to their respective gates.
- **Live Statistics:** Displays the number of accepted and rejected packages.
- **Processing History:** Maintains the last five processed inputs.
- **Reset Functionality:** Resets the simulation statistics and history.

## 🛠️ Technologies Used

- HTML5 – Structure of the application.
- CSS3 – Styling, animations, and conveyor belt design.
- JavaScript – DFA logic, state transitions, input validation, and simulation functionality.
- SVG – DFA state diagram visualization.

## 📂 Project Structure

```text
DFA-Conveyor-Sorting-System/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🚀 How to Run the Project

1. Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/DFA-Conveyor-Sorting-System.git
```

2. Navigate to the project folder:

```bash
cd DFA-Conveyor-Sorting-System
```

3. Open the project in Visual Studio Code.

4. Run `index.html` using the Live Server extension or open it directly in your browser.

5. Enter a binary number and observe the DFA processing and conveyor sorting simulation.

## 🧪 Sample Test Cases

| Binary Input | Decimal Value | Expected Result |
|---|---:|---|
| 11 | 3 | ACCEPT |
| 110 | 6 | ACCEPT |
| 1001 | 9 | ACCEPT |
| 101 | 5 | REJECT |
| 111 | 7 | REJECT |

## 📚 Learning Outcomes

Through this project, we explored:

- Deterministic Finite Automata (DFA).
- States, alphabets, and transition functions.
- Initial and accepting states.
- Binary number processing.
- State transition visualization.
- Practical applications of automata theory in automated systems.

## 🔮 Future Enhancements

- Integrate physical conveyor belt hardware.
- Add sensor-based package detection.
- Introduce multiple sorting categories using different DFA models.
- Implement real-time monitoring and advanced analytics.

## 👨‍💻 Project Information

**Project:** DFA Conveyor Sorting System

**Domain:** Theory of Computation

**Type:** Web-Based Simulation

**Technologies:** HTML, CSS, JavaScript

**Platform:** Visual Studio Code

---

⭐ If you find this project interesting, consider giving the repository a star!

**Developed as an academic project to demonstrate the practical application of Automata Theory.**

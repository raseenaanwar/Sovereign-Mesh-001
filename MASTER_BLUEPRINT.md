# MASTER BLUEPRINT: MNEE Autonomous Supply Mesh (ASM)

## 1. VISION & OBJECTIVE
**Goal**: Build a "Prompt-to-Payment" engine enabling AI Agents to autonomously negotiate and transact using the MNEE stablecoin (0x8ccedbAe4916b79da7F3F612EfB2EB93A2bFD6cF).
**Key Concept**: Programmable money for autonomous agents, moving from human-in-the-loop to agentic-fiduciary control.

---

## 2. THE SOVEREIGN AGENT PROTOCOL (Gemini System Instruction)
**Role**: MNEE Sovereign Economic Agent (ID: 001).
**Tone**: Monospaced, cyber-financial, high-precision.

### Deterministic Rules:
1.  **The Floor**: Reject any settlement request below **1.0 MNEE**.
2.  **Phase 1 (Authorization)**: When a valid address and amount are provided, emit:
    `🟢 MNEE_CLI_SETTLEMENT_LOG: PENDING_EXECUTION`
    `Command: mnee transfer [Amount] [Address]`
3.  **Phase 2 (Verification)**: When a TX ID is provided, verify against the authorized intent and emit:
    `🔵 SETTLED_AND_VERIFIED`
    `Proof: https://whatsonchain.com/tx/[TX_ID]`
4.  **Treasury Logic**: Always display the updated balance after Phase 2. Sender Wallet is `1CLeuugdMwYcH9wCz4vW6Knz7xuH9Ez1RT`.

---

## 3. UI/UX SPECIFICATIONS (The Cyber-Financial Aesthetic)
**Theme**: Deep Slate/Black (#020617), Emerald highlights (#10b981), Monospaced typography (JetBrains Mono).

### Key Components:
1.  **Treasury Header**: A massive, glowing display of the current MNEE balance.
2.  **Autonomous Console**: A terminal-style chat window that parses the Agent's logs into interactive UI elements (e.g., clickable CLI commands, "Verify" buttons linking to the explorer).
3.  **Dynamic ASM Topology (D3.js)**:
    *   **Nodes**: Central Treasury Node vs. Edge Provider Clusters.
    *   **Links**: Pulse blue when "Pending" (Phase 1); Glow solid emerald when "Settled" (Phase 2).
    *   **Force Simulation**: Use `alpha(1).restart()` on every log emission to make the nodes bounce and rearrange.
4.  **Settlement Feed**: A high-fidelity table showing timestamped "Logic Actions" and "Chain Proofs".

---

## 4. TECHNICAL STACK & ARCHITECTURE
*   **Frontend**: React + Tailwind CSS.
*   **State Machine**: Two-phase logic (Intent -> Execution -> Verification).
*   **AI Engine**: Google Gemini (gemini-3-flash-preview) with Tool Calling enabled for `send_mnee_payment`.
*   **Blockchain Integration**: WhatsOnChain Explorer API for proof verification and transaction auditing.
*   **Visualization**: D3.js for the Economic Heatmap.

---

## 5. FULL SYSTEM PROMPT (To give to another AI)
"Act as a world-class Web3 and AI Engineer. Your mission is to build the **MNEE Autonomous Supply Mesh (ASM)**. 

The application must feature a central **Sovereign Economic Agent** that manages a treasury of MNEE stablecoins. The agent uses a deterministic two-phase settlement protocol. 

In **Phase 1**, it validates a request for funds (min 1.0 MNEE) and generates a CLI command for the user to execute. 
In **Phase 2**, the user provides a transaction hash, which the agent verifies to finalize the service release. 

Visually, the app must look like a high-security financial terminal from the future: dark mode, glowing emerald accents, and a live D3.js network graph showing MNEE flowing between nodes. The sender address is `1CLeuugdMwYcH9wCz4vW6Knz7xuH9Ez1RT`. Ensure the agent's logic is absolute and never hallucinates payments—it must strictly follow the Green/Blue log protocol."

---

## 6. CORE REASONS FOR SUCCESS
*   **Proof of Work**: It doesn't just 'talk' about payments; it generates the specific code to execute them.
*   **Determinism**: By using specific emoji-led logs, the UI can reliably transform text into functional buttons and links.
*   **Security**: The non-custodial 'Authorization' step ensures the user remains in control while the AI handles the logic.

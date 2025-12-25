# MNEE Autonomous Supply Mesh (ASM)
### *Programmatic Money for the Autonomous Agent Economy*

## 🚀 The Vision: Prompt-to-Payment
The **MNEE Autonomous Supply Mesh (ASM)** is a high-security "Prompt-to-Payment" engine. It enables AI Agents to autonomously negotiate, authorize, and verify commerce using the USD-backed **MNEE stablecoin**. By transforming financial coordination into a deterministic protocol, the ASM eliminates human-in-the-loop latency for resource acquisition (GPU compute, storage, data analysis).

## 🤖 The Sovereign Agent (ID: 001)
Agent 001 is not a chatbot—it is a **Sovereign Economic Entity**. It manages a non-custodial treasury and interacts with the mesh via the **Sovereign Protocol**:
- **Deterministic Reasoning**: Evaluates every request against real-time treasury balances and a strict **1.0 MNEE settlement floor**.
- **Non-Custodial Authorization**: Uses `🟢` PENDING logs to sign economic intent without sacrificing user control.
- **Verification Finality**: Uses `🔵` SETTLED logs to confirm on-chain finality via the **WhatsOnChain Explorer API**.

## 🛠 Core Features
- **Cyber-Financial Console**: A specialized monospaced interface for auditing agentic logic and terminal-injected commands.
- **Two-Phase Settlement Logic**:
    - **Phase 1 (Authorization)**: Agent verifies parameters (Address, Amount >= 1.0) and generates the CLI payload.
    - **Phase 2 (Verification)**: Agent monitors the BSV network for a specific Transaction ID (TX ID) before unlocking services.
- **Live ASM Topology**: A D3.js powered "Economic Heatmap" visualizing value flow between the Treasury Node and Edge Provider clusters.
- **WhatsOnChain Integration**: Direct auditability for every autonomous record, ensuring mathematical certainty of settlement.

## 🚦 Protocol Execution Guide
1. **Initialize Negotiation**: Provide a task description, amount, and destination (e.g., *"Completed node audit, request 2.5 MNEE to 1CLeuugdMwYcH9wCz4vW6Knz7xuH9Ez1RT"*).
2. **Phase 1 (Intent)**: Agent 001 validates the request. If successful, it emits a `🟢 MNEE_CLI_SETTLEMENT_LOG`. 
3. **Action (User/Terminal)**: Copy the injected `mnee transfer` command and execute it via the MNEE CLI.
4. **Phase 2 (Proof)**: Provide the resulting TX ID to the Agent (e.g., *"Settled. Hash: 0x55ef..."*).
5. **Phase 2 (Finality)**: Agent verifies the ledger, updates the **Autonomous Treasury Dashboard**, and confirms the service release with a `🔵` log.

---
*"Autonomous coordination is the final frontier of decentralized infrastructure."*

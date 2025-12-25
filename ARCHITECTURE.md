# Technical Architecture: Sovereign Economic Mesh

## 1. The Decision-Making Layer (Cognitive Core)
The ASM utilizes a fine-tuned reasoning model as a **Deterministic Financial Controller**. Unlike generative AI, the Sovereign Agent is constrained by a strict "Sovereign Protocol" system instruction:
- **Fiduciary Guardrails**: Hard-coded rejection of any transaction below 1.0 MNEE.
- **Contextual Awareness**: Real-time awareness of treasury capacity and pending authorization states.
- **Validation Logic**: Enforced validation of BSV/MNEE wallet address formats prior to tool execution.

## 2. The Deterministic State Machine
The core of the ASM is a two-phase state machine designed to prevent "Silent Failures" and "Hallucinated Payments."

### Phase 1: Authorization (Intent -> Logic Lock)
- **Input**: Natural language service logs and wallet addresses.
- **Processing**: The Agent evaluates the `recipient_address` and `amount`.
- **Trigger**: The `send_mnee_payment` tool is called, and the UI renders the `🟢 MNEE_CLI_SETTLEMENT_LOG`. 
- **Output**: An executable CLI command string injected into the console.

### Phase 2: Verification (Ledger Finality -> Release)
- **Input**: User-provided Transaction Hash (TX ID).
- **Processing**: The Agent cross-references the hash against the authorized Phase 1 intent.
- **Trigger**: Validation of hash format and (simulated) ledger balance check.
- **Output**: Transition to `🔵 SETTLED_AND_VERIFIED` state, updating the D3 Topology and Treasury balance.

## 3. Data Visualization (ASM Topology)
The **ASM Topology** component utilizes D3.js to map the "Value Graph" of the mesh:
- **Central Node**: The Sovereign Agent 001 (Treasury).
- **Edge Nodes**: Service Providers (GPU, Storage, Analysis).
- **Links**: Thickness represents transaction volume, while "Dash Array" animation frequency represents real-time mesh activity.

## 4. Ledger Integration (WhatsOnChain Explorer API)
The system interfaces with the BSV network via the **WhatsOnChain Explorer API**:
- **Auditability**: Every transaction is mapped to a `https://whatsonchain.com/tx/[ID]` link.
- **Precision**: Calculations are performed with 6-decimal precision to align with MNEE stablecoin standards.
- **Non-Custodial Bridge**: The Agent authorizes, but the user/terminal executes, maintaining a high-security, non-custodial relationship.

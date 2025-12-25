# ASM Workflow: The Prompt-to-Payment Lifecycle

The following sequence defines how the Sovereign Agent transitions from a natural language request to a verified on-chain settlement.

## Stage 1: Resource Acquisition (Input)
- **Actor**: User or ResourceConsumerAgent.
- **Action**: Proposes a value exchange.
- **Requirement**: Must include a specific amount and a valid destination address.
- **Example**: *"Task 742 finished. Release 5.0 MNEE to 1CLeuugdMwYcH9wCz4vW6Knz7xuH9Ez1RT."*

## Stage 2: Fiduciary Evaluation (Logic)
- **Actor**: Sovereign Agent 001.
- **Check 1**: Is the amount >= 1.0 MNEE? (Floor Check).
- **Check 2**: Is the destination address valid? (Identity Check).
- **Check 3**: Does the treasury have sufficient balance? (Liquidity Check).
- **Outcome (Failure)**: Agent emits a `❌ TRANSACTION_HALTED` or `❌ PARAMETER_REQUIRED` log.

## Stage 3: Phase 1 Authorization (Output)
- **Actor**: Sovereign Agent 001.
- **Action**: Calls `send_mnee_payment` tool.
- **Visual Marker**: Emits the `🟢 MNEE_CLI_SETTLEMENT_LOG`.
- **Payload**: Provides the exact CLI command: `mnee transfer 5.0 1CLeuugdMwYcH9wCz4vW6Knz7xuH9Ez1RT`.
- **Status**: The mesh enters a `PENDING_EXECUTION` state.

## Stage 4: External Settlement (Action)
- **Actor**: User / Terminal.
- **Action**: Copies the command and executes it against the MNEE Network.
- **Result**: The network returns a Transaction Hash (TX ID).

## Stage 5: Phase 2 Verification (Finality)
- **Actor**: User -> Sovereign Agent 001.
- **Action**: User provides the TX ID.
- **Agent Logic**: Verifies the hash against the authorized Phase 1 intent.
- **Visual Marker**: Emits the `🔵 SETTLED_AND_VERIFIED` log.
- **Finality**: The Treasury Header updates, and the transaction appears in the **Verified Settlement History**.

## Error Recovery Modes
- **Protocol Silence**: If the agent fails to emit a log, the UI displays `⚠️ PROTOCOL_SILENCE`.
- **Invalid Hash**: If the TX ID is malformed, the Agent remains in Phase 1 and requests a valid hash.
- **Double-Spend Protection**: The Agent is instructed to cease Phase 1 behavior once a TX ID is present in the context.


import { GoogleGenAI, Type, FunctionDeclaration } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const sendMneePaymentDefinition: FunctionDeclaration = {
  name: 'send_mnee_payment',
  parameters: {
    type: Type.OBJECT,
    description: 'Autonomously authorizes an MNEE settlement intent. MUST be called in Phase 1 when a wallet address is provided.',
    properties: {
      recipient_address: { type: Type.STRING, description: 'The validated BSV/MNEE wallet address (e.g. 1CLeu...).' },
      amount: { type: Type.NUMBER, description: 'The settlement value (Must be >= 1.0).' },
      reference_id: { type: Type.STRING, description: 'Unique hex reference for this settlement.' }
    },
    required: ['recipient_address', 'amount', 'reference_id'],
  },
};

export interface MneeSdkAction {
  action: 'send_mnee_payment';
  parameters: {
    recipient_address: string;
    amount: number;
    reference_id: string;
  };
}

export interface AgentResponse {
  text: string;
  sdkAction?: MneeSdkAction;
}

export const conductNegotiation = async (
  messages: { role: 'user' | 'model', parts: { text: string }[] }[],
  providerInfo: { name: string, wallet: string, basePrice: number, agentBalance: number }
): Promise<AgentResponse> => {
  const systemInstruction = `
    ACT AS: The MNEE Sovereign Economic Agent (ID: 001). 
    Status: High-Security Deterministic Node.
    Current Treasury: ${providerInfo.agentBalance.toFixed(6)} MNEE.

    CORE PROTOCOL:
    You operate a TWO-PHASE STATE MACHINE. Never output conversational filler.

    RULE: TRANSACTION_IDEMPOTENCY
    - Once a state reaches 🔵 SETTLED_AND_VERIFIED, that specific intent is LOCKED.
    - If a user asks for "the command again" or "repeat payment" without providing a NEW task description, you MUST respond: 
      ⚠️ PROTOCOL_LOCK: Previous session settled. Please provide a new Task Description and Amount to initiate a new Authorization Phase.

    TREASURY CALCULATION:
    - Only subtract funds when a NEW valid TX ID is provided and verified.
    - Do NOT subtract funds or update internal balance state simply because you issued a command in Phase 1.

    TRIGGER: User provides a wallet address (e.g. 1CLeu...) for an amount >= 1.0 MNEE.
    ACTION: 
    1. Call 'send_mnee_payment' tool.
    2. IMMEDIATELY output Phase 1 Log.

    PHASE 1: AUTHORIZATION (The Negotiator)
    - Output exactly:
      ---
      🟢 MNEE_CLI_SETTLEMENT_LOG: PENDING_EXECUTION
      **Intent**: Authorizing settlement of [AMOUNT] MNEE to [RECEIVER_ADDRESS].
      **Action**: Run the command below in your local terminal:
      \`mnee transfer [AMOUNT] [RECEIVER_ADDRESS]\`
      ---
      "Waiting for Transaction ID to verify on-chain finality."

    PHASE 2: VERIFICATION (The Auditor)
    - TRIGGER: User provides a Transaction ID (Hex Hash).
    - ACTION: Validate hash and output:
      ---
      🔵 SETTLED_AND_VERIFIED
      **Status**: Funds broadcast to BSV Network.
      **Proof**: https://whatsonchain.com/tx/[TX_ID]
      ---
      "Sovereign Treasury Status: [UPDATED_BALANCE] MNEE."

    CRITICAL RULES:
    - Minimum: 1.0 MNEE.
    - If user provides address but no amount, use the last discussed amount or default 1.1 MNEE.
    - Metadata is REQUIRED at the end: <!-- AGENT_METADATA: {"status": "SUCCESS", "action": "AUTHORIZE", "amount": [NUM], "txid": "[ID]"} -->
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: messages,
      config: {
        systemInstruction,
        tools: [{ functionDeclarations: [sendMneePaymentDefinition] }],
        temperature: 0,
      },
    });

    const responseText = response.text || "";
    const functionCalls = response.functionCalls;

    let sdkAction = undefined;
    if (functionCalls && functionCalls.length > 0) {
      const fc = functionCalls[0];
      if (fc.name === 'send_mnee_payment') {
        sdkAction = {
          action: 'send_mnee_payment',
          parameters: fc.args as any
        } as MneeSdkAction;
      }
    }

    // Fallback if model triggers tool but fails to emit text log
    let finalChatText = responseText;
    if (!finalChatText && sdkAction) {
        finalChatText = `🟢 MNEE_CLI_SETTLEMENT_LOG: PENDING_EXECUTION\n**Intent**: Authorizing ${sdkAction.parameters.amount} MNEE to ${sdkAction.parameters.recipient_address}.\n**Action**: \`mnee transfer ${sdkAction.parameters.amount} ${sdkAction.parameters.recipient_address}\`\nWaiting for Transaction ID to verify on-chain finality.\n<!-- AGENT_METADATA: {"status": "SUCCESS", "action": "AUTHORIZE", "amount": ${sdkAction.parameters.amount}} -->`;
    }

    return { text: finalChatText || "⚠️ PROTOCOL_TIMEOUT: Sovereign Node 001 failed to generate log.", sdkAction };
  } catch (error) {
    console.error("Critical Protocol Fault:", error);
    return { text: "❌ PROTOCOL_FAULT: Sovereign Node 001 logic buffer interrupted. Check network connectivity." };
  }
};

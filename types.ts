
export enum AgentStatus {
  IDLE = 'IDLE',
  NEGOTIATING = 'NEGOTIATING',
  AWAITING_PROOF = 'AWAITING_PROOF',
  EXECUTING = 'EXECUTING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Agent {
  id: string;
  name: string;
  type: 'CONSUMER' | 'PROVIDER';
  status: AgentStatus;
  balance: number;
  wallet: string;
  specialization: string;
  budget?: number;
  oracleUrl?: string;
  negotiationHistory: NegotiationLog[];
}

export interface NegotiationLog {
  timestamp: string;
  role: 'CONSUMER' | 'PROVIDER';
  message: string;
  price?: number;
  outcome: 'ACCEPTED' | 'REJECTED' | 'PROPOSED';
}

export interface Transaction {
  id: string;
  from: string;
  to: string;
  amount: number;
  status: 'PENDING' | 'ESCROWED' | 'RELEASED' | 'REFUNDED';
  timestamp: string;
  task: string;
  proofHash?: string;
  network?: string;
}

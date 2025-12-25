
import React from 'react';
import { Agent, AgentStatus, Transaction } from './types';

export const MNEE_CONTRACT_ADDRESS = "0x8ccedbAe4916b79da7F3F612EfB2EB93A2bFD6cF";

export const INITIAL_AGENTS: Agent[] = [
  {
    id: 'agent-1',
    name: 'Sovereign Economic Agent',
    type: 'CONSUMER',
    status: AgentStatus.IDLE,
    balance: 10,
    wallet: '1CLeuugdMwYcH9wCz4vW6Knz7xuH9Ez1RT',
    specialization: 'Independent Financial Orchestration',
    budget: 100,
    oracleUrl: 'https://api.mnee.io/verify',
    negotiationHistory: [
      { timestamp: new Date().toISOString(), role: 'CONSUMER', message: 'Node online. Identity verified: 1CLeuugdMwYcH9wCz4vW6Knz7xuH9Ez1RT', outcome: 'PROPOSED' }
    ]
  },
  {
    id: 'agent-2',
    name: 'HyperCompute Node 7',
    type: 'PROVIDER',
    status: AgentStatus.IDLE,
    balance: 1200,
    wallet: '0xdef...456',
    specialization: 'GPU Cloud / Rendering',
    negotiationHistory: []
  },
  {
    id: 'agent-3',
    name: 'DataPulse Analyzer',
    type: 'CONSUMER',
    status: AgentStatus.IDLE,
    balance: 2500,
    wallet: '0x789...ghi',
    specialization: 'Predictive Modeling',
    negotiationHistory: []
  }
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    from: '1CLeuugdMwYcH9wCz4vW6Knz7xuH9Ez1RT',
    to: '0xdef...456',
    amount: 1.5,
    status: 'RELEASED',
    timestamp: '2024-05-20T10:30:00Z',
    task: 'System Health Check Render',
    proofHash: '0xsha256_...882',
    network: 'WhatsOnChain Explorer API'
  }
];

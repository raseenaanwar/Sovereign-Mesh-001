
import React from 'react';

const ContractViewer: React.FC = () => {
  const solidityCode = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title MNEEAutonomousEscrow
 * @dev Handles programmatic USD-backed MNEE settlements for AI-to-AI commerce.
 */
contract MNEEAutonomousEscrow is ReentrancyGuard {
    using ECDSA for bytes32;

    IERC20 public immutable mnee;
    address public constant VALIDATOR_ORACLE = 0x123...456; // AI Mesh Validator

    struct Escrow {
        address consumer;
        address provider;
        uint256 amount;
        bytes32 taskHash;
        uint256 expiry;
        bool completed;
        bool refunded;
    }

    mapping(uint256 => Escrow) public escrows;
    uint256 public nextId;

    event EscrowCreated(uint256 id, address consumer, address provider, uint256 amount);
    event TaskValidated(uint256 id, bytes32 proof);
    event FailSafeRefund(uint256 id);

    constructor(address _mnee) {
        mnee = IERC20(_mnee);
    }

    /**
     * @notice Locks MNEE for a specific AI-driven task.
     * @param _provider The AI Agent providing the service.
     * @param _amount Amount of MNEE to lock.
     * @param _taskHash Cryptographic commitment to the task requirements.
     * @param _duration Time until the fail-safe is enabled (min 24h).
     */
    function initiate(address _provider, uint256 _amount, bytes32 _taskHash, uint256 _duration) external nonReentrant {
        require(_duration >= 24 hours, "Fail-safe period too short");
        require(mnee.transferFrom(msg.sender, address(this), _amount), "Lock failed");

        escrows[nextId] = Escrow({
            consumer: msg.sender,
            provider: _provider,
            amount: _amount,
            taskHash: _taskHash,
            expiry: block.timestamp + _duration,
            completed: false,
            refunded: false
        });

        emit EscrowCreated(nextId++, msg.sender, _provider, _amount);
    }

    /**
     * @notice Releases payment to Provider upon submission of valid AI proof.
     */
    function release(uint256 _id, bytes memory _signature) external nonReentrant {
        Escrow storage e = escrows[_id];
        require(!e.completed && !e.refunded, "Escrow finalized");
        
        // Verify signature from the AI Mesh Validator
        bytes32 message = keccak256(abi.encodePacked(_id, e.taskHash)).toEthSignedMessageHash();
        require(message.recover(_signature) == VALIDATOR_ORACLE, "Invalid AI Proof");

        e.completed = true;
        require(mnee.transfer(e.provider, e.amount), "MNEE release failed");
        emit TaskValidated(_id, e.taskHash);
    }

    /**
     * @notice "Huang-Speed" Fail-Safe: Refund consumer if task is not validated in time.
     */
    function failSafeRefund(uint256 _id) external nonReentrant {
        Escrow storage e = escrows[_id];
        require(block.timestamp > e.expiry, "Escrow not yet expired");
        require(!e.completed && !e.refunded, "Escrow finalized");

        e.refunded = true;
        require(mnee.transfer(e.consumer, e.amount), "Refund failed");
        emit FailSafeRefund(_id);
    }
}`;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="px-6 py-4 bg-slate-800/50 border-b border-slate-700 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-sm font-bold text-slate-200">MNEEAutonomousEscrow.sol</span>
          </div>
          <span className="text-[10px] font-black bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/20 uppercase tracking-widest">Production-Ready</span>
        </div>
        <pre className="p-6 text-[11px] mono text-slate-400 overflow-x-auto leading-relaxed max-h-[600px] scrollbar-thin scrollbar-thumb-slate-700">
          <code>{solidityCode}</code>
        </pre>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: 'Conditional Release', desc: 'Signed AI proofs act as on-chain keys for value unlock.', icon: 'key' },
          { title: 'Huang-Speed Safety', desc: 'Automatic refund logic protects consumers from idle agents.', icon: 'clock' },
          { title: 'ECDSA Verification', desc: 'Leverages standard cryptography for agent-to-agent trust.', icon: 'shield' }
        ].map((feat, i) => (
          <div key={i} className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800 hover:border-emerald-500/30 transition-colors group">
            <i data-lucide={feat.icon} className="w-5 h-5 text-emerald-500 mb-3 group-hover:scale-110 transition-transform"></i>
            <h4 className="font-bold text-white text-sm mb-1">{feat.title}</h4>
            <p className="text-xs text-slate-500 leading-relaxed">{feat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContractViewer;

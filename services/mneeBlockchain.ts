
import { ethers } from 'ethers';
// Note: In some esm environments @mnee/sdk might export differently, 
// if unavailable we fall back to direct ethers interaction which is always reliable for ERC20.
import { MNEE_CONTRACT_ADDRESS } from '../constants';

const MNEE_ABI = [
  "function balanceOf(address owner) view returns (uint256)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "function decimals() view returns (uint8)",
  "function symbol() view returns (string)"
];

export class MneeBlockchainService {
  private provider: ethers.JsonRpcProvider;
  private wallet: ethers.Wallet | null = null;
  private contract: ethers.Contract | null = null;

  constructor() {
    // WhatsOnChain Explorer API RPC
    this.provider = new ethers.JsonRpcProvider("https://rpc.ankr.com/eth_sepolia");
    
    const privateKey = (import.meta as any).env?.VITE_WALLET_PRIVATE_KEY || "";
    if (privateKey) {
      this.wallet = new ethers.Wallet(privateKey, this.provider);
      this.contract = new ethers.Contract(MNEE_CONTRACT_ADDRESS, MNEE_ABI, this.wallet);
    }
  }

  async getBalance(address?: string): Promise<string> {
    const target = address || this.wallet?.address;
    if (!target || !this.contract) return "0.00";
    try {
      const balance = await this.contract.balanceOf(target);
      return ethers.formatUnits(balance, 6); // MNEE uses 6 decimals
    } catch (e) {
      console.error("Balance fetch error:", e);
      return "Error";
    }
  }

  async requestFaucet(): Promise<string> {
    // This is a simulation of a faucet request. 
    // In a real MNEE SDK environment, you would call sdk.requestSandboxTokens()
    return new Promise((resolve) => {
      setTimeout(() => resolve("Success: 1,000 MNEE requested to WhatsOnChain Explorer API wallet."), 2000);
    });
  }

  async settlePayment(recipient: string, amount: string): Promise<string> {
    if (!this.wallet || !this.contract) throw new Error("Wallet not configured. Please set VITE_WALLET_PRIVATE_KEY.");
    
    try {
      const parsedAmount = ethers.parseUnits(amount, 6);
      const tx = await this.contract.transfer(recipient, parsedAmount);
      const receipt = await tx.wait();
      return receipt.hash;
    } catch (e: any) {
      console.error("Settlement error:", e);
      throw new Error(e.reason || e.message || "Transaction failed");
    }
  }

  getWalletAddress() {
    return this.wallet?.address || "No Wallet Configured";
  }
}

export const mneeBlockchain = new MneeBlockchainService();

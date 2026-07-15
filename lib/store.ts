import { create } from 'zustand';
import { BrowserProvider, JsonRpcSigner } from 'ethers';

interface WalletState {
  address: string | null;
  provider: BrowserProvider | null;
  signer: JsonRpcSigner | null;
  network: string | null;
  connect: () => Promise<void>;
  disconnect: () => void;
}

export const useWallet = create<WalletState>((set) => ({
  address: null,
  provider: null,
  signer: null,
  network: null,
  connect: async () => {
    if (typeof window !== 'undefined' && (window as any).ethereum) {
      try {
        const provider = new BrowserProvider((window as any).ethereum);
        await provider.send("eth_requestAccounts", []);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        const network = await provider.getNetwork();
        
        set({ address, provider, signer, network: network.name });
      } catch (err) {
        console.error("Failed to connect wallet", err);
        alert("Failed to connect wallet.");
      }
    } else {
      console.warn("MetaMask not found. Please install MetaMask to use ProofLedger features.");
      alert("MetaMask not detected. Connecting in Demo Mode.");
      set({ 
        address: "0xDemo" + Math.random().toString(16).slice(2, 10), 
        provider: null, 
        signer: null, 
        network: "Demo Network" 
      });
    }
  },
  disconnect: () => {
    set({ address: null, provider: null, signer: null, network: null });
  }
}));

interface UIState {
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isMobileMenuOpen: false,
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
}));

import { Contract, BrowserProvider } from "ethers";

// Fallback ABI for the DocumentRegistry
const contractABI = [
  "function registerDocument(bytes32 hash, string fileName, string fileType) external",
  "function verifyDocument(bytes32 hash) view returns (address, uint256, string, string, bool)",
  "event DocumentRegistered(bytes32 indexed hash, address indexed owner, uint256 timestamp)"
];

const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "0x0000000000000000000000000000000000000000"; // Mock address

export async function getContract(providerOrSigner: any) {
  return new Contract(CONTRACT_ADDRESS, contractABI, providerOrSigner);
}

// A mock verification function for the demo mode when no real contract is deployed
const MOCK_DB: Record<string, { owner: string, timestamp: number, fileName: string, fileType: string, exists: boolean }> = {};

export async function registerOnChain(signer: any, hash: string, fileName: string, fileType: string) {
  if (CONTRACT_ADDRESS === "0x0000000000000000000000000000000000000000") {
    // Demo Mode
    return new Promise((resolve) => {
      setTimeout(() => {
        MOCK_DB[hash] = {
          owner: signer ? signer.address : "0xDemoUser...",
          timestamp: Math.floor(Date.now() / 1000),
          fileName,
          fileType,
          exists: true
        };
        resolve("0xMockTransactionHashDemo...");
      }, 1500);
    });
  }

  const contract = await getContract(signer);
  const tx = await contract.registerDocument(hash, fileName, fileType);
  await tx.wait();
  return tx.hash;
}

export async function verifyOnChain(provider: any, hash: string) {
  if (CONTRACT_ADDRESS === "0x0000000000000000000000000000000000000000") {
    // Demo Mode
    return new Promise((resolve) => {
      setTimeout(() => {
        if (MOCK_DB[hash]) {
          resolve(MOCK_DB[hash]);
        } else {
          resolve({ exists: false });
        }
      }, 1000);
    });
  }

  const contract = await getContract(provider);
  try {
    const [owner, timestamp, fileName, fileType, exists] = await contract.verifyDocument(hash);
    return {
      owner,
      timestamp: Number(timestamp),
      fileName,
      fileType,
      exists
    };
  } catch (err) {
    console.error("Verification failed:", err);
    return { exists: false };
  }
}

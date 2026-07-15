"use client";

import { useState, useRef } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadCloud, File, CheckCircle, Loader2 } from "lucide-react";
import { generateFileHash } from "@/lib/hash";
import { registerOnChain } from "@/lib/blockchain";
import { useWallet } from "@/lib/store";

export default function RegisterPage() {
  const [file, setFile] = useState<File | null>(null);
  const [hash, setHash] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [successTx, setSuccessTx] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { signer, address } = useWallet();

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setSuccessTx(null);
      // Generate hash immediately in browser
      const generatedHash = await generateFileHash(selectedFile);
      setHash(generatedHash);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      setFile(droppedFile);
      setSuccessTx(null);
      const generatedHash = await generateFileHash(droppedFile);
      setHash(generatedHash);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleRegister = async () => {
    if (!signer) {
      alert("Please connect your wallet first.");
      return;
    }
    if (!hash || !file) return;

    setIsRegistering(true);
    try {
      const txHash = await registerOnChain(signer, hash, file.name, file.type || "unknown");
      setSuccessTx(txHash as string);
    } catch (err) {
      console.error("Registration failed", err);
      alert("Transaction failed or was rejected.");
    } finally {
      setIsRegistering(false);
    }
  };

  const reset = () => {
    setFile(null);
    setHash(null);
    setSuccessTx(null);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold text-primary mb-2">Register Document</h1>
        <p className="text-muted">Create an immutable, timestamped record of your document on the blockchain.</p>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          {!file ? (
            <div 
              className={`p-12 text-center border-2 border-dashed transition-all duration-200 ${
                isDragging ? 'border-accent bg-accent/5' : 'border-border/60 hover:border-border hover:bg-surface-muted/30'
              } m-6 rounded-3xl cursor-pointer`}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-primary">
                <UploadCloud size={28} />
              </div>
              <h3 className="text-lg font-medium text-primary mb-2">Drag & drop your file here</h3>
              <p className="text-sm text-muted mb-6">Supports PDF, PNG, JPG, DOCX up to 50MB</p>
              <Button variant="secondary" className="pointer-events-none">Browse Files</Button>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                onChange={handleFileSelect}
              />
              <p className="text-xs text-muted/70 mt-6 mt-8">
                Your file never leaves your browser. Only the cryptographic footprint is generated and stored.
              </p>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8"
            >
              <div className="flex items-start justify-between mb-8 pb-8 border-b border-border/50">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-surface-muted flex items-center justify-center text-primary">
                    <File size={24} />
                  </div>
                  <div>
                    <h3 className="font-medium text-primary line-clamp-1">{file.name}</h3>
                    <p className="text-sm text-muted">{formatFileSize(file.size)} • {file.type || 'Unknown type'}</p>
                  </div>
                </div>
                {!successTx && (
                  <Button variant="ghost" size="sm" onClick={reset} className="text-muted">
                    Remove
                  </Button>
                )}
              </div>

              <div className="mb-8">
                <p className="text-sm font-medium text-primary mb-2">Cryptographic Hash (SHA-256)</p>
                <div className="p-4 rounded-xl bg-surface-muted/50 border border-border/50 font-mono text-xs text-muted break-all">
                  {hash ? hash : "Generating hash..."}
                </div>
              </div>

              {successTx ? (
                <div className="p-6 rounded-2xl bg-[#C2D1B2]/20 border border-[#C2D1B2]/30 text-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 text-accent-dark shadow-sm">
                    <CheckCircle size={24} />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-primary mb-2">Document Registered</h3>
                  <p className="text-sm text-muted mb-4">Your document hash has been permanently recorded.</p>
                  <p className="text-xs font-mono text-muted/70 break-all bg-white/50 p-2 rounded-lg inline-block">
                    Tx: {successTx}
                  </p>
                  <div className="mt-6">
                    <Button variant="outline" onClick={reset} className="bg-white">Register Another</Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <Button 
                    className="w-full sm:w-auto px-8" 
                    size="lg"
                    onClick={handleRegister}
                    disabled={isRegistering || !hash || !address}
                  >
                    {isRegistering ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Confirming in Wallet...
                      </>
                    ) : (
                      "Register on Chain"
                    )}
                  </Button>
                  {!address && (
                    <p className="text-sm text-error">Please connect your wallet to register.</p>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

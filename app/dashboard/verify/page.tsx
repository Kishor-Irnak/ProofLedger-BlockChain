"use client";

import { useState, useRef } from "react";
import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UploadCloud, File, CheckCircle, XCircle, Search, Loader2 } from "lucide-react";
import { generateFileHash } from "@/lib/hash";
import { verifyOnChain } from "@/lib/blockchain";
import { useWallet } from "@/lib/store";

export default function VerifyPage() {
  const [mode, setMode] = useState<"file" | "hash">("file");
  const [file, setFile] = useState<File | null>(null);
  const [hashInput, setHashInput] = useState("");
  const [activeHash, setActiveHash] = useState<string | null>(null);
  
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [isDragging, setIsDragging] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { provider } = useWallet();

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setResult(null);
      const generatedHash = await generateFileHash(selectedFile);
      setActiveHash(generatedHash);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      setFile(droppedFile);
      setResult(null);
      const generatedHash = await generateFileHash(droppedFile);
      setActiveHash(generatedHash);
    }
  };

  const handleVerify = async () => {
    const hashToVerify = mode === "file" ? activeHash : hashInput;
    if (!hashToVerify) return;

    setIsVerifying(true);
    setResult(null);
    try {
      // In a real app we'd need a provider even if wallet isn't connected
      // but for demo we can mock or use window.ethereum if exists
      const res = await verifyOnChain(provider || undefined, hashToVerify);
      setResult(res);
    } catch (err) {
      console.error(err);
      setResult({ exists: false });
    } finally {
      setIsVerifying(false);
    }
  };

  const reset = () => {
    setFile(null);
    setActiveHash(null);
    setHashInput("");
    setResult(null);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold text-primary mb-2">Verify Document</h1>
        <p className="text-muted">Check if a document exists on the blockchain and verify its original timestamp and owner.</p>
      </div>

      <div className="flex space-x-2 mb-6 p-1 bg-surface-muted rounded-xl w-fit">
        <button
          onClick={() => { setMode("file"); reset(); }}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${mode === "file" ? "bg-white text-primary shadow-sm" : "text-muted hover:text-primary"}`}
        >
          Upload File
        </button>
        <button
          onClick={() => { setMode("hash"); reset(); }}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${mode === "hash" ? "bg-white text-primary shadow-sm" : "text-muted hover:text-primary"}`}
        >
          Paste Hash
        </button>
      </div>

      <Card>
        <CardContent className="p-0">
          {mode === "file" && !file && (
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
                <Search size={28} />
              </div>
              <h3 className="text-lg font-medium text-primary mb-2">Select a file to verify</h3>
              <p className="text-sm text-muted mb-6">We will calculate the hash locally.</p>
              <Button variant="secondary" className="pointer-events-none">Browse Files</Button>
              <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileSelect} />
            </div>
          )}

          {mode === "file" && file && !result && (
            <div className="p-8">
              <div className="flex items-center space-x-4 mb-6 p-4 rounded-xl bg-surface-muted/50 border border-border/50">
                <File className="text-muted" />
                <div className="flex-1 overflow-hidden">
                  <p className="font-medium text-primary truncate">{file.name}</p>
                  <p className="text-xs text-muted font-mono truncate">{activeHash}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={reset}>Clear</Button>
              </div>
              <Button onClick={handleVerify} disabled={isVerifying || !activeHash} size="lg" className="w-full sm:w-auto px-8">
                {isVerifying ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Verify on Blockchain"}
              </Button>
            </div>
          )}

          {mode === "hash" && !result && (
            <div className="p-8">
              <div className="mb-6">
                <label className="block text-sm font-medium text-primary mb-2">Enter SHA-256 Hash</label>
                <Input 
                  value={hashInput}
                  onChange={(e) => setHashInput(e.target.value)}
                  placeholder="0x..."
                  className="font-mono"
                />
              </div>
              <Button onClick={handleVerify} disabled={isVerifying || !hashInput} size="lg" className="w-full sm:w-auto px-8">
                {isVerifying ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Verify on Blockchain"}
              </Button>
            </div>
          )}

          {result && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-8 border-t border-border/50 bg-surface-muted/20">
              {result.exists ? (
                <div>
                  <div className="flex items-start space-x-4 mb-8">
                    <div className="w-12 h-12 rounded-full bg-[#C2D1B2]/30 flex items-center justify-center text-accent-dark flex-shrink-0">
                      <CheckCircle size={28} />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-primary mb-1">Document Verified</h3>
                      <p className="text-muted">A perfect match was found on the blockchain.</p>
                    </div>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-4 mb-8">
                    <div className="p-4 rounded-xl bg-white border border-border/50 shadow-sm">
                      <p className="text-xs font-medium text-muted mb-1">Registered On</p>
                      <p className="font-medium text-primary">{new Date(result.timestamp * 1000).toLocaleString()}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-border/50 shadow-sm">
                      <p className="text-xs font-medium text-muted mb-1">Original Filename</p>
                      <p className="font-medium text-primary">{result.fileName}</p>
                    </div>
                    <div className="sm:col-span-2 p-4 rounded-xl bg-white border border-border/50 shadow-sm">
                      <p className="text-xs font-medium text-muted mb-1">Registered By (Wallet)</p>
                      <p className="font-mono text-sm text-primary break-all">{result.owner}</p>
                    </div>
                  </div>
                  <Button onClick={reset} variant="outline" className="bg-white">Verify Another</Button>
                </div>
              ) : (
                <div>
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="w-12 h-12 rounded-full bg-[#D98C82]/20 flex items-center justify-center text-error flex-shrink-0">
                      <XCircle size={28} />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-primary mb-1">No Record Found</h3>
                      <p className="text-muted">This document hash does not exist in the registry.</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-surface-muted text-sm text-muted mb-8">
                    <p>The file may never have been registered, or it may have been modified. Even a single byte change alters the hash completely.</p>
                  </div>
                  <Button onClick={reset} variant="outline" className="bg-white">Try Another</Button>
                </div>
              )}
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

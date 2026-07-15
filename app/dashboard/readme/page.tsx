"use client";

import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, FileKey, Layers, Network, Database, Hexagon, Code, Zap, FileUp, Cpu, Smartphone, CheckCircle } from "lucide-react";

export default function ReadmePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-16">
      <div className="mb-8">
        <h1 className="font-serif text-4xl font-semibold text-primary mb-3">Project Readme</h1>
        <p className="text-lg text-muted">A premium decentralized application for zero-knowledge document verification.</p>
      </div>

      {/* Intro Section */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Card className="bg-gradient-to-br from-white to-[#F5F2EB] border-[#EEDBBB]/50">
          <CardContent className="p-8 md:p-10">
            <div className="flex items-start space-x-6">
              <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-primary flex-shrink-0">
                <ShieldCheck size={32} />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-primary mb-3">What is ProofLedger?</h2>
                <p className="text-primary/80 leading-relaxed mb-4">
                  ProofLedger is a blockchain-powered SaaS interface designed to prove document authenticity without ever storing the actual document on the cloud or blockchain. By computing a cryptographic footprint (SHA-256 hash) entirely within your browser, we guarantee zero-knowledge privacy.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-white border border-border/50">Zero-Knowledge</Badge>
                  <Badge variant="secondary" className="bg-white border border-border/50">Immutable Records</Badge>
                  <Badge variant="secondary" className="bg-white border border-border/50">Client-side Hashing</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* How it Works - Visual Diagram */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
        <h3 className="font-serif text-2xl font-semibold text-primary mb-6">How it Works</h3>
        
        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Arrow paths (hidden on mobile) */}
          <div className="hidden md:block absolute top-1/2 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-accent/50 via-border to-accent/50 -translate-y-1/2 z-0" />
          
          <div className="relative z-10 p-6 rounded-[2rem] bg-white border border-border/50 shadow-sm text-center">
            <div className="w-14 h-14 mx-auto bg-surface-muted rounded-full flex items-center justify-center text-primary mb-4">
              <FileUp size={24} />
            </div>
            <h4 className="font-medium text-primary mb-2">1. Select Document</h4>
            <p className="text-sm text-muted">You choose a file on your device. It never leaves your browser.</p>
          </div>

          <div className="relative z-10 p-6 rounded-[2rem] bg-white border border-accent/30 shadow-md text-center transform md:-translate-y-2">
            <div className="w-14 h-14 mx-auto bg-[#C2D1B2]/30 rounded-full flex items-center justify-center text-accent-dark mb-4">
              <Cpu size={24} />
            </div>
            <h4 className="font-medium text-primary mb-2">2. Local Hash Generation</h4>
            <p className="text-sm text-muted">A SHA-256 algorithm creates a unique string representing the exact bytes.</p>
          </div>

          <div className="relative z-10 p-6 rounded-[2rem] bg-white border border-border/50 shadow-sm text-center">
            <div className="w-14 h-14 mx-auto bg-surface-muted rounded-full flex items-center justify-center text-primary mb-4">
              <Network size={24} />
            </div>
            <h4 className="font-medium text-primary mb-2">3. Blockchain Registry</h4>
            <p className="text-sm text-muted">Your wallet signs a transaction saving only the hash on the smart contract.</p>
          </div>
        </div>
      </motion.div>

      {/* Tech Stack */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
        <h3 className="font-serif text-2xl font-semibold text-primary mb-6">Technology Stack</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex items-center space-x-4 p-5 rounded-2xl bg-white border border-border/50 shadow-sm hover:border-accent/50 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
              <Layers size={24} />
            </div>
            <div>
              <h4 className="font-medium text-primary">Next.js 15 App Router</h4>
              <p className="text-sm text-muted">Server components & optimized routing</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 p-5 rounded-2xl bg-white border border-border/50 shadow-sm hover:border-accent/50 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
              <Hexagon size={24} />
            </div>
            <div>
              <h4 className="font-medium text-primary">Ethers.js & Solidity</h4>
              <p className="text-sm text-muted">Web3 wallet & smart contract interaction</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 p-5 rounded-2xl bg-white border border-border/50 shadow-sm hover:border-accent/50 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
              <Zap size={24} />
            </div>
            <div>
              <h4 className="font-medium text-primary">Tailwind CSS & shadcn/ui</h4>
              <p className="text-sm text-muted">Premium utility styling & component architecture</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 p-5 rounded-2xl bg-white border border-border/50 shadow-sm hover:border-accent/50 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
              <Database size={24} />
            </div>
            <div>
              <h4 className="font-medium text-primary">Zustand State</h4>
              <p className="text-sm text-muted">Lightweight client-side wallet & UI state management</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Production Readiness */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }}>
        <Card className="bg-surface-muted/50 border-border/50">
          <CardContent className="p-8">
            <h3 className="font-serif text-2xl font-semibold text-primary mb-4 flex items-center">
              <Smartphone className="mr-3 text-muted" size={24} />
              Production Ready Details
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <CheckCircle className="mr-3 text-accent-dark flex-shrink-0 mt-0.5" size={18} />
                <span className="text-sm text-primary/80"><strong>Fully Responsive:</strong> Layout adapts beautifully from mobile screens up to ultrawide desktops. The sidebar collapses into a slide-over menu on small screens.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="mr-3 text-accent-dark flex-shrink-0 mt-0.5" size={18} />
                <span className="text-sm text-primary/80"><strong>Graceful Degradation:</strong> If MetaMask is not installed, the application smartly falls back to a realistic &quot;Demo Mode&quot; so the user experience is not blocked.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="mr-3 text-accent-dark flex-shrink-0 mt-0.5" size={18} />
                <span className="text-sm text-primary/80"><strong>Accessibility:</strong> High contrast text, proper focus states, HTML semantic tags, and aria labels where needed across the luxury design system.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="mr-3 text-accent-dark flex-shrink-0 mt-0.5" size={18} />
                <span className="text-sm text-primary/80"><strong>Performant Animations:</strong> Using Framer Motion cautiously to add a premium feel without bogging down rendering times.</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

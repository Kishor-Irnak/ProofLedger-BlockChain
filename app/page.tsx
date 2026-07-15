"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, FileCheck, Lock, Activity, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      {/* Ambient background matching reference */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[60%] h-[60%] bg-gradient-to-b from-[#EEDBBB]/40 to-transparent rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-gradient-to-t from-[#D98C82]/10 to-transparent rounded-full blur-3xl opacity-50" />
      </div>

      <header className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">
            <ShieldCheck size={20} />
          </div>
          <span className="font-serif text-2xl font-bold text-primary">ProofLedger</span>
        </div>
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-muted">
          <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
          <Link href="#how-it-works" className="hover:text-primary transition-colors">How it Works</Link>
          <Link href="#use-cases" className="hover:text-primary transition-colors">Use Cases</Link>
        </nav>
        <div className="flex items-center space-x-4">
          <Link href="/dashboard">
            <Button variant="ghost" className="hidden sm:inline-flex">Sign In</Button>
          </Link>
          <Link href="/dashboard">
            <Button className="rounded-full px-6">Open Dashboard</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 relative z-10">
        <section className="max-w-7xl mx-auto px-8 pt-20 pb-32 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <Badge className="mb-6 bg-accent/20 text-accent-dark border-accent/30 hover:bg-accent/30">
              Web3 Document Verification
            </Badge>
            <h1 className="font-serif text-5xl md:text-7xl font-semibold leading-[1.1] tracking-tight text-primary mb-6">
              Verify document truth on-chain.
            </h1>
            <p className="text-lg md:text-xl text-muted mb-10 leading-relaxed max-w-lg">
              Generate cryptographic proofs of your documents in the browser and register them on the blockchain. Tamper-proof, immutable, and instantly verifiable without ever uploading the actual file.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/dashboard/register">
                <Button size="lg" className="w-full sm:w-auto rounded-full text-base group">
                  Register a Document
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                </Button>
              </Link>
              <Link href="/dashboard/verify">
                <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full text-base bg-white/50 backdrop-blur">
                  Verify a Record
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            {/* Mockup Dashboard Visual */}
            <div className="relative rounded-[2.5rem] border border-white/40 bg-white/40 backdrop-blur-xl p-4 shadow-2xl overflow-hidden transform perspective-1000 rotate-y-[-5deg] rotate-x-[2deg]">
              <div className="rounded-[2rem] border border-border/50 bg-background overflow-hidden flex h-[400px]">
                <div className="w-48 border-r border-border/50 bg-surface/50 p-4 hidden sm:block">
                  <div className="w-24 h-4 bg-muted/20 rounded-full mb-8"></div>
                  <div className="space-y-4">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="w-full h-8 bg-muted/10 rounded-xl"></div>
                    ))}
                  </div>
                </div>
                <div className="flex-1 p-6 flex flex-col">
                  <div className="w-48 h-6 bg-muted/20 rounded-full mb-8"></div>
                  <div className="h-32 rounded-2xl bg-gradient-to-br from-[#EEDBBB] to-[#D98C82]/20 mb-4 p-6 flex flex-col justify-end">
                    <div className="w-32 h-6 bg-white/50 rounded-full"></div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-1 h-24 bg-surface rounded-2xl border border-border/50"></div>
                    <div className="flex-1 h-24 bg-surface rounded-2xl border border-border/50"></div>
                  </div>
                </div>
              </div>
              
              {/* Floating Element */}
              <div className="absolute -bottom-6 -left-6 p-4 rounded-2xl bg-white/90 backdrop-blur-xl border border-white/50 shadow-xl flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-primary">
                  <CheckCircle size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-primary">Verified</p>
                  <p className="text-xs text-muted font-mono">0x4a9b...2f1e</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-surface-solid border-y border-border/50">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-primary mb-4">Enterprise-grade authenticity</h2>
              <p className="text-muted">Designed for organizations that require cryptographic certainty without compromising user experience or data privacy.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Lock, title: "Zero-Knowledge Storage", desc: "Files never leave your device. We only store the SHA-256 hash footprint on-chain." },
                { icon: ShieldCheck, title: "Immutable Proof", desc: "Once registered, the timestamp and ownership record cannot be altered or forged." },
                { icon: Activity, title: "Instant Verification", desc: "Anyone with the original file can instantly verify its authenticity and provenance." }
              ].map((f, i) => (
                <div key={i} className="p-8 rounded-[2rem] bg-background border border-border/50 transition-transform hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-2xl bg-surface-muted flex items-center justify-center text-primary mb-6">
                    <f.icon size={24} />
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-3">{f.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/50 py-8 bg-surface-solid">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted">
          <p>© 2026 ProofLedger. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-primary">Privacy</Link>
            <Link href="#" className="hover:text-primary">Terms</Link>
            <Link href="#" className="hover:text-primary">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${className}`}>
      {children}
    </span>
  );
}

"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { FileText, ShieldCheck, AlertCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useWallet } from "@/lib/store";

export default function DashboardOverview() {
  const { address } = useWallet();

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Card */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative rounded-[2.5rem] overflow-hidden border border-white/40 shadow-xl bg-white p-8 md:p-12 min-h-[320px] flex flex-col justify-end">
          {/* Abstract background */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-[#EEDBBB] via-[#FDFBF7] to-[#FDFBF7]" />
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#D98C82]/10 to-transparent blur-2xl mix-blend-multiply" />
            <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px]" />
          </div>

          <div className="relative z-10 max-w-2xl">
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-primary mb-4 leading-tight">
              Establish unbreakable trust for your digital assets.
            </h1>
            <p className="text-primary/70 text-lg mb-8 max-w-lg">
              Register documents on the blockchain to create permanent, tamper-proof records of authenticity.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/dashboard/register">
                <Button className="rounded-full px-6 shadow-md" size="lg">
                  Register New Document
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        <StatsCard 
          title="Total Registered" 
          value="1,248" 
          icon={<FileText className="text-muted" />} 
          delay={0.1}
        />
        <StatsCard 
          title="Verified Checks" 
          value="8,592" 
          icon={<ShieldCheck className="text-accent-dark" />} 
          delay={0.2}
        />
        <StatsCard 
          title="Failed Verifications" 
          value="14" 
          icon={<AlertCircle className="text-error" />} 
          delay={0.3}
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-xl">Recent Activity</CardTitle>
              <CardDescription>Your latest blockchain interactions</CardDescription>
            </div>
            <Link href="/dashboard/records">
              <Button variant="ghost" size="sm" className="text-muted text-xs">
                View All <ArrowRight size={14} className="ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {address ? (
              <div className="space-y-4 mt-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-surface-muted/50 border border-border/50">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-primary">
                        <FileText size={16} />
                      </div>
                      <div>
                        <p className="font-medium text-sm">NDA_Signed_v{i}.pdf</p>
                        <p className="text-xs text-muted font-mono mt-0.5">Hash: 0x{`${i * 1234}a${i * 5678}b...${i * 9012}c`}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-accent-dark">Registered</p>
                      <p className="text-xs text-muted mt-0.5">{i} hr ago</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-surface-muted flex items-center justify-center mx-auto mb-4 text-muted">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="font-medium text-primary mb-2">Wallet Not Connected</h3>
                <p className="text-sm text-muted max-w-sm mx-auto mb-4">
                  Connect your Web3 wallet to view your personal registration history and activity.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

function StatsCard({ title, value, icon, delay }: { title: string, value: string, icon: React.ReactNode, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
    >
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-medium text-muted">{title}</p>
            {icon}
          </div>
          <p className="font-serif text-4xl font-semibold text-primary">{value}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

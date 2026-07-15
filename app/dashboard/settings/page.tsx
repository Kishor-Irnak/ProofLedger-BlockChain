"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useWallet } from "@/lib/store";
import { Wallet, Globe, Code, Shield } from "lucide-react";

export default function SettingsPage() {
  const { address, network, connect, disconnect } = useWallet();

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold text-primary mb-2">Settings</h1>
        <p className="text-muted">Manage your wallet connection and network preferences.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <Wallet className="mr-2 h-5 w-5 text-muted" /> Wallet Connection
          </CardTitle>
          <CardDescription>Connect to Web3 to interact with the registry.</CardDescription>
        </CardHeader>
        <CardContent>
          {address ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-surface-muted border border-border/50">
              <div className="mb-4 sm:mb-0">
                <p className="text-sm font-medium text-primary mb-1">Connected Address</p>
                <p className="font-mono text-sm text-muted">{address}</p>
              </div>
              <Button variant="outline" onClick={disconnect} className="bg-white text-error hover:bg-error/10 hover:text-error border-error/20">
                Disconnect
              </Button>
            </div>
          ) : (
            <div className="text-center p-6 border border-border/50 rounded-xl">
              <p className="text-sm text-muted mb-4">No wallet connected.</p>
              <Button onClick={connect}>Connect MetaMask</Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <Globe className="mr-2 h-5 w-5 text-muted" /> Network Status
          </CardTitle>
          <CardDescription>Current blockchain network details.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white border border-border/50 shadow-sm">
              <p className="text-xs font-medium text-muted mb-1">Active Network</p>
              <div className="flex items-center mt-1">
                <div className={`w-2 h-2 rounded-full mr-2 ${network ? 'bg-accent-dark' : 'bg-muted'}`} />
                <p className="font-medium text-primary capitalize">{network || 'Disconnected'}</p>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white border border-border/50 shadow-sm">
              <p className="text-xs font-medium text-muted mb-1">RPC Endpoint</p>
              <p className="font-mono text-sm text-primary truncate">Default MetaMask RPC</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <Code className="mr-2 h-5 w-5 text-muted" /> Smart Contract
          </CardTitle>
          <CardDescription>Registry contract configuration.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="p-4 rounded-xl bg-white border border-border/50 shadow-sm mb-4">
            <p className="text-xs font-medium text-muted mb-1">Contract Address</p>
            <p className="font-mono text-sm text-primary break-all">
              {process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "0x0000000000000000000000000000000000000000 (Demo Mode)"}
            </p>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted bg-surface-muted/50 p-3 rounded-lg">
            <Shield size={16} className="text-accent-dark" />
            <span>Using v1.0 DocumentRegistry ABI</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

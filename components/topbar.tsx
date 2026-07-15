"use client";

import { useWallet, useUIStore } from "@/lib/store";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Wallet, Search, Menu } from "lucide-react";
import { Input } from "./ui/input";

export function Topbar() {
  const { address, connect, network } = useWallet();
  const { toggleMobileMenu } = useUIStore();

  const truncateAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <header className="h-20 flex items-center justify-between px-8 bg-surface/30 backdrop-blur-md border-b border-border/30 z-10 sticky top-0">
      <div className="flex items-center flex-1 max-w-md relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
        <Input 
          type="text" 
          placeholder="Search by hash or document name..." 
          className="pl-10 bg-white/50 border-border/50 rounded-full h-10 focus-visible:ring-accent shadow-sm w-full"
        />
      </div>

      <div className="flex items-center space-x-4 ml-4">
        {network && (
          <Badge variant="outline" className="hidden sm:inline-flex bg-white/50 backdrop-blur">
            <div className="w-2 h-2 rounded-full bg-accent-dark mr-2" />
            {network}
          </Badge>
        )}
        
        {address ? (
          <Button variant="secondary" className="rounded-full font-mono text-xs">
            <Wallet size={14} className="mr-2" />
            {truncateAddress(address)}
          </Button>
        ) : (
          <Button onClick={connect} variant="default" className="rounded-full shadow-sm">
            <Wallet size={16} className="mr-2" />
            Connect Wallet
          </Button>
        )}
        
        <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleMobileMenu}>
          <Menu size={20} />
        </Button>
      </div>
    </header>
  );
}

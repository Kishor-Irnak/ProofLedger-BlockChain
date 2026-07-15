"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, LayoutDashboard, FileUp, CheckCircle, FileText, Settings, BookOpen, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/lib/store";
import { Button } from "./ui/button";

const navItems = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Register", href: "/dashboard/register", icon: FileUp },
  { name: "Verify", href: "/dashboard/verify", icon: CheckCircle },
  { name: "Records", href: "/dashboard/records", icon: FileText },
  { name: "Readme", href: "/dashboard/readme", icon: BookOpen },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { isMobileMenuOpen, closeMobileMenu } = useUIStore();

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-primary/20 backdrop-blur-sm z-40 md:hidden"
          onClick={closeMobileMenu}
        />
      )}
      <aside className={cn(
        "w-64 flex-shrink-0 bg-surface/90 md:bg-surface/40 backdrop-blur-xl border border-border/50 flex flex-col m-4 rounded-3xl shadow-lg md:shadow-sm overflow-hidden z-50 transition-transform duration-300",
        "fixed inset-y-0 left-0 md:relative md:translate-x-0",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-[120%]"
      )}>
        <div className="md:hidden absolute top-4 right-4">
          <Button variant="ghost" size="icon" onClick={closeMobileMenu} className="text-muted hover:text-primary">
            <X size={20} />
          </Button>
        </div>
        <div className="p-6 flex items-center space-x-3">
        <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-white">
          <ShieldCheck size={20} />
        </div>
        <span className="font-serif text-2xl tracking-tight font-semibold text-primary">ProofLedger</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={closeMobileMenu}
              className={cn(
                "flex items-center space-x-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-white text-primary shadow-sm"
                  : "text-muted hover:bg-surface-muted hover:text-primary"
              )}
            >
              <item.icon size={18} className={isActive ? "text-primary" : "text-muted"} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-border/30 md:border-t-0">
        <div className="p-4 rounded-2xl bg-surface-muted/50 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-border flex items-center justify-center text-primary font-serif font-bold">
            U
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium text-primary truncate">User Workspace</p>
            <p className="text-xs text-muted truncate">Free Tier</p>
          </div>
        </div>
      </div>
    </aside>
    </>
  );
}

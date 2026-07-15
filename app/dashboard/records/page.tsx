"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ExternalLink, Copy, Check } from "lucide-react";

// Mock data to simulate recent records since we can't easily index events without a backend
const MOCK_RECORDS = [
  { id: 1, hash: "0x8f2d5a3c9b7e1f4...0a2b", name: "Q3_Financial_Report.pdf", date: "2026-07-15T08:22:00Z", owner: "0x4a9B...2F1E", type: "application/pdf" },
  { id: 2, hash: "0xc73b1d9f4e2a8c5...5e6d", name: "Employment_Agreement_Doe.docx", date: "2026-07-14T14:45:00Z", owner: "0x4a9B...2F1E", type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
  { id: 3, hash: "0x3a5e8b2c1d9f4a7...9c8b", name: "Design_Assets_Final.zip", date: "2026-07-12T10:15:00Z", owner: "0x9c3A...1E4B", type: "application/zip" },
  { id: 4, hash: "0x9f4a7c2e1b8d5f3...1a2b", name: "Patent_Filing_Draft.pdf", date: "2026-07-10T09:30:00Z", owner: "0x4a9B...2F1E", type: "application/pdf" },
];

export default function RecordsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const copyToClipboard = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredRecords = MOCK_RECORDS.filter(r => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.hash.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-primary mb-2">Recent Records</h1>
          <p className="text-muted">A log of recently registered documents on the network.</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
          <Input 
            placeholder="Search files or hashes..." 
            className="pl-9 bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-surface-muted/50 text-muted uppercase text-xs font-semibold border-b border-border/50">
                <tr>
                  <th className="px-6 py-4 rounded-tl-[2rem]">Document</th>
                  <th className="px-6 py-4">Hash</th>
                  <th className="px-6 py-4">Registered Date</th>
                  <th className="px-6 py-4">Owner</th>
                  <th className="px-6 py-4 text-right rounded-tr-[2rem]">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.length > 0 ? (
                  filteredRecords.map((record, index) => (
                    <motion.tr 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      key={record.id} 
                      className="border-b border-border/30 hover:bg-surface-muted/20 transition-colors last:border-0"
                    >
                      <td className="px-6 py-5">
                        <div className="font-medium text-primary mb-1">{record.name}</div>
                        <Badge variant="secondary" className="font-normal text-[10px]">{record.type.split('/')[1] || 'file'}</Badge>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-xs text-muted truncate max-w-[120px]">{record.hash}</span>
                          <button 
                            onClick={() => copyToClipboard(record.hash, record.id)}
                            className="text-muted hover:text-primary transition-colors p-1"
                          >
                            {copiedId === record.id ? <Check size={14} className="text-accent-dark" /> : <Copy size={14} />}
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-muted">
                        {new Date(record.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-5">
                        <span className="font-mono text-xs bg-surface-muted px-2 py-1 rounded-md text-primary">
                          {record.owner}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <Button variant="ghost" size="sm" className="h-8 px-2 text-muted hover:text-primary">
                          <ExternalLink size={16} />
                        </Button>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-muted">
                      No matching records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

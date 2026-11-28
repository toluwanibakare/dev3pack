"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { PublicKey } from "@solana/web3.js";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { SideRail, MobileNav } from "@/components/dashboard/SideRail";
import { explorerAddressUrl, explorerTxUrl, truncateAddress } from "@/lib/constants";
import { getTrustEntryPda } from "@/lib/pda";
import type { ReceiptLogItem } from "@/lib/types";

export default function ReceiptsPage() {
  const [receipts, setReceipts] = useState<ReceiptLogItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/receipts")
      .then((r) => (r.ok ? r.json() : { receipts: [] }))
      .then((d) => {
        if (Array.isArray(d.receipts)) setReceipts(d.receipts);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-zinc-100 md:pl-[76px]">
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-40" />
      <SideRail />
      <MobileNav />

      <div className="relative mx-auto max-w-[1100px] px-5 pb-24 pt-8 sm:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#14F195]">
              Supabase + Solana Devnet · Native SOL
            </p>
            <h1 className="mt-1 font-display text-2xl font-extrabold text-white">
              On-Chain Action Receipts
            </h1>
          </div>
          <Link
            href="/dashboard/console"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Guard Console
          </Link>
        </div>

        <div className="rounded-[22px] border border-white/[0.07] bg-[#111119] p-5">
          {loading ? (
            <p className="text-xs text-zinc-400">Loading receipts from Supabase...</p>
          ) : receipts.length === 0 ? (
            <p className="text-xs text-zinc-500">No guarded action receipts recorded yet.</p>
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {receipts.map((r) => {
                let pdaUrl: string | null = null;
                if (!r.txSignature) {
                  try {
                    const [pda] = getTrustEntryPda(new PublicKey(r.targetWallet));
                    pdaUrl = explorerAddressUrl(pda.toBase58());
                  } catch {
                    pdaUrl = null;
                  }
                }
                return (
                  <div
                    key={r.id}
                    className="flex flex-wrap items-center justify-between gap-4 py-3 text-xs"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            r.status === "CONFIRMED"
                              ? "bg-[#14F195]/15 text-[#14F195]"
                              : "bg-red-500/15 text-red-400"
                          }`}
                        >
                          {r.status === "CONFIRMED" ? "CONFIRMED ON-CHAIN" : "BLOCKED (PRE-FLIGHT)"}
                        </span>
                        <span className="font-mono text-zinc-300">
                          To: {truncateAddress(r.targetWallet)} · Grade {r.grade}
                        </span>
                      </div>
                      {r.errorReason ? (
                        <p className="mt-1 text-red-300/90">{r.errorReason}</p>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-mono font-semibold text-white">
                        {r.amountSol} SOL
                      </span>
                      {r.txSignature ? (
                        <a
                          href={explorerTxUrl(r.txSignature)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[#14F195] hover:underline"
                        >
                          {truncateAddress(r.txSignature, 5)}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : pdaUrl ? (
                        <a
                          href={pdaUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-red-300 hover:underline"
                        >
                          TrustEntry PDA
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

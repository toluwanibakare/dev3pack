import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function DocsPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-14 text-zinc-200">
      <div className="mx-auto max-w-3xl space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-1.5 text-xs text-zinc-300 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to SolVox
        </Link>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#14F195]">
            Documentation · Solana Devnet
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-white">
            SolVox Protocol &amp; API Reference
          </h1>
        </div>

        <section className="space-y-2 rounded-2xl border border-white/10 bg-[#111119] p-6 text-sm">
          <h2 className="font-semibold text-white">Deployed Anchor Program</h2>
          <p className="font-mono text-xs text-[#14F195]">
            Program ID: GQqUyuyVnf9vHG3hzHztPt53nZyRSjnrmjLSmEabRNjc
          </p>
          <ul className="list-disc space-y-1 pl-5 text-xs text-zinc-400">
            <li><code className="text-zinc-200">PolicyVault</code> PDA: <code>[&quot;vault&quot;, owner]</code> — stores daily spend limit, spent today, minimum Trust Grade (1–5), and native SOL balance.</li>
            <li><code className="text-zinc-200">TrustEntry</code> PDA: <code>[&quot;trust&quot;, target]</code> — stores attested grade (1=F..5=A) and 32-byte SHA-256 report hash.</li>
            <li><code className="text-zinc-200">ActionReceipt</code> PDA: <code>[&quot;receipt&quot;, vault, nonce]</code> — immutable on-chain proof of guarded execution.</li>
          </ul>
        </section>

        <section className="space-y-2 rounded-2xl border border-white/10 bg-[#111119] p-6 text-sm">
          <h2 className="font-semibold text-white">Live API Endpoints</h2>
          <ul className="list-disc space-y-1 pl-5 text-xs text-zinc-400">
            <li><code>POST /api/analyze-target</code> — Wash-loop RPC scorer + Firecrawl web check + Devnet <code>set_trust_grade</code> attestation + Supabase report.</li>
            <li><code>POST /api/voice/transcribe</code> — ElevenLabs Scribe STT + natural-language intent parser.</li>
            <li><code>POST /api/voice/speak</code> — ElevenLabs TTS audio verdict synthesis.</li>
            <li><code>GET / POST /api/receipts</code> — Supabase-backed execution receipt feed.</li>
          </ul>
        </section>
      </div>
    </main>
  );
}

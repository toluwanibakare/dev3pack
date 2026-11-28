import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AboutPage() {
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
            About SolVox
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-white">
            The AI proposes. The Solana program decides.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            SolVox is an on-chain Trust &amp; Policy Firewall built for the Dev3pack × Solana Global Online Hackathon. Off-chain intelligence (Solana RPC wash-loop detection, Firecrawl domain checks, and ElevenLabs voice) investigates targets and proposes actions, while an Anchor PolicyVault enforces daily SOL limits and minimum Trust Grades on-chain.
          </p>
        </div>

        <section className="space-y-2 rounded-2xl border border-white/10 bg-[#111119] p-6 text-xs text-zinc-400">
          <h2 className="text-sm font-semibold text-white">Honest Scope &amp; Limitations</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>Runs on Solana Devnet with native SOL only (no SPL Token-2022 vaults yet).</li>
            <li>Trust grades are attested by a single backend attestor keypair in this hackathon release; multi-attestor quorum is planned post-hackathon.</li>
            <li>Brand-new wallets with zero on-chain history are graded <code>Unknown</code> and blocked by the vault policy.</li>
          </ul>
        </section>
      </div>
    </main>
  );
}

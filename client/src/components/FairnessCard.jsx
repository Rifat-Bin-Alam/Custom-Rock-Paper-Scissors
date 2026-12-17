export default function FairnessCard({ hmac, roundResult, verificationStatus }) {
  return (
    <section className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-indigo-400" />
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            HMAC-SHA256 Fairness
          </h2>
        </div>

        {verificationStatus === 'verified' && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-0.5 text-xs font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Verified
          </span>
        )}

        {verificationStatus === 'failed' && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/40 bg-rose-500/15 px-3 py-0.5 text-xs font-semibold text-rose-300">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
            Verification Failed
          </span>
        )}

        {verificationStatus === 'pending' && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/80 px-3 py-0.5 text-xs font-medium text-slate-300">
            Move Locked
          </span>
        )}
      </div>

      <div className="mt-3 space-y-2 text-xs">
        <div className="rounded-xl bg-slate-950/70 px-3 py-2">
          <p className="text-[11px] text-slate-400">Commitment (HMAC)</p>
          <p className="mt-0.5 break-all font-mono text-[11px] text-indigo-300">
            {hmac || 'Generating commitment...'}
          </p>
        </div>

        {roundResult && (
          <div className="animate-fade-in grid gap-2 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-950/70 px-3 py-2">
              <p className="text-[11px] text-slate-400">Revealed Move</p>
              <p className="mt-0.5 font-mono text-xs text-cyan-300">{roundResult.computerMove}</p>
            </div>
            <div className="rounded-xl bg-slate-950/70 px-3 py-2">
              <p className="text-[11px] text-slate-400">Revealed Nonce</p>
              <p className="mt-0.5 break-all font-mono text-[11px] text-slate-300">
                {roundResult.nonce}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

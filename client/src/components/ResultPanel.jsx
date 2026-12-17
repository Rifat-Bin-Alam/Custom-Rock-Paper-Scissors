const RESULT_STYLES = {
  Win: {
    label: 'You Win',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    glow: 'border-emerald-500/30 bg-emerald-950/20',
  },
  Lose: {
    label: 'You Lose',
    badge: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
    glow: 'border-rose-500/30 bg-rose-950/20',
  },
  Draw: {
    label: 'Draw',
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    glow: 'border-amber-500/30 bg-amber-950/20',
  },
};

export default function ResultPanel({ roundResult, onNewRound, loading }) {
  if (!roundResult) {
    return null;
  }

  const style = RESULT_STYLES[roundResult.result] || RESULT_STYLES.Draw;

  return (
    <section
      className={`animate-fade-in rounded-2xl border p-5 backdrop-blur-sm ${style.glow}`}
    >
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-6">
          <span
            className={`inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-bold tracking-wide uppercase ${style.badge}`}
          >
            {style.label}
          </span>

          <div className="flex items-center gap-3 text-sm">
            <div className="text-center sm:text-left">
              <p className="text-[11px] uppercase tracking-wider text-slate-400">Your Move</p>
              <p className="text-base font-semibold text-indigo-300">{roundResult.playerMove}</p>
            </div>

            <span className="px-1 text-xs font-semibold text-slate-500">VS</span>

            <div className="text-center sm:text-left">
              <p className="text-[11px] uppercase tracking-wider text-slate-400">Computer</p>
              <p className="text-base font-semibold text-cyan-300">{roundResult.computerMove}</p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onNewRound}
          disabled={loading}
          className="cursor-pointer rounded-xl bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:bg-indigo-400 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          New Round
        </button>
      </div>
    </section>
  );
}

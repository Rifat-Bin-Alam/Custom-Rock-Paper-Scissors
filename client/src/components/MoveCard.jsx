export default function MoveCard({
  move,
  index,
  beatsLabel,
  disabled,
  isPlayerPick,
  isComputerPick,
  onSelect,
}) {
  let stateClasses =
    'border-slate-800 bg-slate-900/75 hover:border-indigo-400/70 hover:bg-slate-800/80 hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/15';

  if (isPlayerPick && isComputerPick) {
    stateClasses = 'border-amber-400/80 bg-amber-500/15 shadow-lg shadow-amber-500/15';
  } else if (isPlayerPick) {
    stateClasses = 'border-indigo-400 bg-indigo-500/15 shadow-lg shadow-indigo-500/20';
  } else if (isComputerPick) {
    stateClasses = 'border-cyan-400/80 bg-cyan-500/15 shadow-lg shadow-cyan-500/15';
  } else if (disabled) {
    stateClasses = 'border-slate-800/70 bg-slate-900/40 opacity-55';
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onSelect(index)}
      className={`group relative flex flex-col items-start justify-between rounded-2xl border p-4 text-left transition-all duration-200 ${stateClasses} ${
        disabled ? 'cursor-default' : 'cursor-pointer active:scale-[0.98]'
      }`}
    >
      <div className="flex w-full items-center justify-between gap-2">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800/90 text-xs font-semibold text-slate-300 group-hover:bg-indigo-500/20 group-hover:text-indigo-200">
          {index + 1}
        </span>

        {isPlayerPick && isComputerPick && (
          <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-medium text-amber-300">
            Both
          </span>
        )}
        {isPlayerPick && !isComputerPick && (
          <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 text-[11px] font-medium text-indigo-300">
            You
          </span>
        )}
        {!isPlayerPick && isComputerPick && (
          <span className="rounded-full bg-cyan-500/20 px-2 py-0.5 text-[11px] font-medium text-cyan-300">
            CPU
          </span>
        )}
      </div>

      <div className="mt-4 w-full">
        <p className="truncate text-lg font-semibold tracking-tight text-white">{move}</p>
        <p className="mt-1 truncate text-xs text-slate-400">Beats {beatsLabel}</p>
      </div>
    </button>
  );
}

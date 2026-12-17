import { useState, useEffect } from 'react';
import { DEFAULT_MOVES, generateRandomMoveName } from '../utils/moveNames.js';

function getValidationError(moves) {
  if (moves.length < 3) {
    return `You need at least 3 moves (currently ${moves.length}).`;
  }
  if (moves.length % 2 === 0) {
    return `Move count must be an odd number (currently ${moves.length}). Add or remove 1 move.`;
  }

  const trimmed = moves.map((name) => name.trim());
  if (trimmed.some((name) => name.length === 0)) {
    return 'Every move must have a name.';
  }

  const unique = new Set(trimmed.map((name) => name.toLowerCase()));
  if (unique.size !== trimmed.length) {
    return 'Move names must be unique.';
  }

  return '';
}

export default function SettingsModal({ isOpen, currentMoves, onClose, onSave }) {
  const [draftMoves, setDraftMoves] = useState(currentMoves);
  const [dragIndex, setDragIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setDraftMoves(currentMoves);
      setDragIndex(null);
      setDragOverIndex(null);
    }
  }, [isOpen, currentMoves]);

  if (!isOpen) {
    return null;
  }

  const validationError = getValidationError(draftMoves);

  function handleAddMove() {
    const newName = generateRandomMoveName(draftMoves);
    setDraftMoves([...draftMoves, newName]);
  }

  function handleRemoveMove(indexToRemove) {
    setDraftMoves(draftMoves.filter((_, index) => index !== indexToRemove));
  }

  function handleRenameMove(indexToUpdate, newValue) {
    const updated = draftMoves.map((move, index) =>
      index === indexToUpdate ? newValue : move
    );
    setDraftMoves(updated);
  }

  function handleDragStart(index) {
    setDragIndex(index);
  }

  function handleDragOver(event, index) {
    event.preventDefault();
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  }

  function handleDrop(dropIndex) {
    if (dragIndex === null || dragIndex === dropIndex) {
      setDragIndex(null);
      setDragOverIndex(null);
      return;
    }

    const reordered = [...draftMoves];
    const [movedItem] = reordered.splice(dragIndex, 1);
    reordered.splice(dropIndex, 0, movedItem);

    setDraftMoves(reordered);
    setDragIndex(null);
    setDragOverIndex(null);
  }

  function handleDragEnd() {
    setDragIndex(null);
    setDragOverIndex(null);
  }

  function handleReset() {
    setDraftMoves([...DEFAULT_MOVES]);
  }

  function handleSave() {
    if (validationError) {
      return;
    }
    const cleaned = draftMoves.map((move) => move.trim());
    onSave(cleaned);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-fade-in flex max-h-[88vh] w-full max-w-lg flex-col rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/50"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold text-white">Game Settings</h2>
            <p className="text-xs text-slate-400">
              Drag to reorder. Each move beats the next (N−1)/2 moves.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto px-5 py-4">
          {draftMoves.map((move, index) => {
            const isDragging = dragIndex === index;
            const isDragTarget = dragOverIndex === index && dragIndex !== index;

            return (
              <div
                key={index}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={(event) => handleDragOver(event, index)}
                onDrop={() => handleDrop(index)}
                onDragEnd={handleDragEnd}
                className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 transition ${
                  isDragTarget
                    ? 'border-indigo-400 bg-indigo-500/15'
                    : 'border-slate-800 bg-slate-950/60'
                } ${isDragging ? 'opacity-40' : 'opacity-100'}`}
              >
                <span
                  title="Drag to reorder"
                  className="cursor-grab select-none text-slate-500 hover:text-slate-300 active:cursor-grabbing"
                >
                  ⋮⋮
                </span>

                <span className="w-6 text-center text-xs font-semibold text-slate-400">
                  {index + 1}
                </span>

                <input
                  type="text"
                  value={move}
                  onChange={(event) => handleRenameMove(index, event.target.value)}
                  placeholder="Move name"
                  maxLength={24}
                  className="flex-1 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-sm text-white outline-none transition focus:border-indigo-500"
                />

                <button
                  type="button"
                  onClick={() => handleRemoveMove(index)}
                  aria-label={`Remove ${move || 'move'}`}
                  className="cursor-pointer rounded-lg px-2 py-1 text-xs font-medium text-slate-400 transition hover:bg-rose-500/15 hover:text-rose-300"
                >
                  Remove
                </button>
              </div>
            );
          })}

          <button
            type="button"
            onClick={handleAddMove}
            className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-700 py-2.5 text-sm font-medium text-indigo-300 transition hover:border-indigo-400 hover:bg-indigo-500/10"
          >
            + Add Move
          </button>

          {validationError && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-300">
              {validationError}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 px-5 py-4">
          <button
            type="button"
            onClick={handleReset}
            className="cursor-pointer rounded-xl px-3 py-2 text-xs font-medium text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            Reset Default
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={Boolean(validationError)}
              onClick={handleSave}
              className="cursor-pointer rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Save Moves
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

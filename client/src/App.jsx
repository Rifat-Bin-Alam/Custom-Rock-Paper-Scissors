import { useState, useEffect, useCallback } from 'react';
import MoveCard from './components/MoveCard.jsx';
import ResultPanel from './components/ResultPanel.jsx';
import FairnessCard from './components/FairnessCard.jsx';
import SettingsModal from './components/SettingsModal.jsx';
import { startRound, playMove } from './utils/api.js';
import { verifyCommitment } from './utils/hmac.js';
import { DEFAULT_MOVES } from './utils/moveNames.js';

function getBeatsLabel(moves, index) {
  const total = moves.length;
  const half = (total - 1) / 2;
  const beatenMoves = [];

  for (let offset = 1; offset <= half; offset += 1) {
    beatenMoves.push(moves[(index + offset) % total]);
  }

  if (beatenMoves.length <= 2) {
    return beatenMoves.join(', ');
  }

  return `${beatenMoves.slice(0, 2).join(', ')} +${beatenMoves.length - 2}`;
}

export default function App() {
  const [moves, setMoves] = useState(DEFAULT_MOVES);
  const [roundId, setRoundId] = useState('');
  const [hmac, setHmac] = useState('');
  const [roundResult, setRoundResult] = useState(null);
  const [verificationStatus, setVerificationStatus] = useState('pending');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [settingsOpen, setSettingsOpen] = useState(false);

  const initNewRound = useCallback(async (activeMoves) => {
    setLoading(true);
    setError('');
    setRoundResult(null);
    setVerificationStatus('pending');
    setHmac('');
    setRoundId('');

    try {
      const data = await startRound(activeMoves);
      setRoundId(data.roundId);
      setHmac(data.hmac);
    } catch (err) {
      setError(err.message || 'Failed to connect to the game server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadInitialRound() {
      setLoading(true);
      setError('');
      setRoundResult(null);
      setVerificationStatus('pending');

      try {
        const data = await startRound(moves);
        if (!cancelled) {
          setRoundId(data.roundId);
          setHmac(data.hmac);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Failed to connect to the game server.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadInitialRound();
    return () => {
      cancelled = true;
    };
  }, [moves]);

  async function handleSelectMove(moveIndex) {
    if (!roundId || roundResult || loading) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = await playMove(roundId, moveIndex);
      const isValid = await verifyCommitment(hmac, data.computerMove, data.nonce);

      setRoundResult(data);
      setVerificationStatus(isValid ? 'verified' : 'failed');
    } catch (err) {
      setError(err.message || 'Something went wrong while playing your move.');
    } finally {
      setLoading(false);
    }
  }

  function handleSaveMoves(updatedMoves) {
    setMoves(updatedMoves);
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.18),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(6,182,212,0.12),_transparent_50%)]" />

      <div className="relative mx-auto flex min-h-screen max-w-4xl flex-col px-4 py-8 sm:px-6 sm:py-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="bg-gradient-to-r from-white via-indigo-100 to-cyan-200 bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-3xl">
              Custom Rock Paper Scissors
            </h1>
            <p className="mt-1 text-xs text-slate-400">
              {moves.length} moves active · Each move beats the next {(moves.length - 1) / 2}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-indigo-400/60 hover:bg-slate-800"
          >
            <span>⚙</span>
            <span>Settings</span>
          </button>
        </header>

        <main className="mt-8 flex flex-1 flex-col gap-6">
          {error && (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
              <span>{error}</span>
              <button
                type="button"
                onClick={() => initNewRound(moves)}
                className="cursor-pointer rounded-lg bg-rose-500/20 px-3 py-1 text-xs font-semibold text-rose-100 hover:bg-rose-500/30"
              >
                Retry
              </button>
            </div>
          )}

          <ResultPanel
            roundResult={roundResult}
            onNewRound={() => initNewRound(moves)}
            loading={loading}
          />

          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-300">
                {roundResult ? 'Round Moves' : 'Choose Your Move'}
              </h2>
              {!roundResult && (
                <span className="text-xs text-slate-500">
                  {loading ? 'Preparing round...' : 'Computer move is locked in'}
                </span>
              )}
            </div>

            <div
              className={`grid gap-3 ${
                moves.length === 3
                  ? 'grid-cols-1 sm:grid-cols-3'
                  : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
              }`}
            >
              {moves.map((move, index) => (
                <MoveCard
                  key={`${move}-${index}`}
                  move={move}
                  index={index}
                  beatsLabel={getBeatsLabel(moves, index)}
                  disabled={loading || Boolean(roundResult) || !roundId}
                  isPlayerPick={roundResult?.playerMove === move}
                  isComputerPick={roundResult?.computerMove === move}
                  onSelect={handleSelectMove}
                />
              ))}
            </div>
          </section>

          <FairnessCard
            hmac={hmac}
            roundResult={roundResult}
            verificationStatus={verificationStatus}
          />
        </main>
      </div>

      <SettingsModal
        isOpen={settingsOpen}
        currentMoves={moves}
        onClose={() => setSettingsOpen(false)}
        onSave={handleSaveMoves}
      />
    </div>
  );
}

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export async function startRound(moves) {
  const response = await fetch(`${API_BASE}/api/round/start`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ moves }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'Could not start a new round.');
  }

  return data;
}

export async function playMove(roundId, playerMoveIndex) {
  const response = await fetch(`${API_BASE}/api/round/play`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ roundId, playerMoveIndex }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'Could not play this move.');
  }

  return data;
}

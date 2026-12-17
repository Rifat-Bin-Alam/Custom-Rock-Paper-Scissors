export function validateMoves(moves) {
  if (!Array.isArray(moves)) {
    return { valid: false, error: 'Moves must be a list.' };
  }

  const cleanedMoves = moves.map((move) => (typeof move === 'string' ? move.trim() : ''));

  if (cleanedMoves.length < 3 || cleanedMoves.length % 2 === 0) {
    return {
      valid: false,
      error: 'You must have an odd number of moves (at least 3).',
    };
  }

  if (cleanedMoves.some((move) => move.length === 0)) {
    return { valid: false, error: 'Move names cannot be empty.' };
  }

  const uniqueNames = new Set(cleanedMoves.map((move) => move.toLowerCase()));
  if (uniqueNames.size !== cleanedMoves.length) {
    return { valid: false, error: 'Move names must be unique.' };
  }

  return { valid: true, cleanedMoves };
}

export function determineResult(moves, playerIndex, computerIndex) {
  if (playerIndex === computerIndex) {
    return 'Draw';
  }

  const total = moves.length;
  const half = (total - 1) / 2;
  const distance = (computerIndex - playerIndex + total) % total;

  return distance <= half ? 'Win' : 'Lose';
}

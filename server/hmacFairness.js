import crypto from 'crypto';

export function pickRandomMoveIndex(moveCount) {
  return crypto.randomInt(0, moveCount);
}

export function generateNonce() {
  return crypto.randomBytes(32).toString('hex');
}

export function createCommitment(move, nonce) {
  return crypto.createHmac('sha256', nonce).update(move).digest('hex');
}

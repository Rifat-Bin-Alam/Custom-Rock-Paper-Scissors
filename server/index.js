import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import cors from 'cors';
import { validateMoves, determineResult } from './gameRules.js';
import { pickRandomMoveIndex, generateNonce, createCommitment } from './hmacFairness.js';

const app = express();
const PORT = process.env.PORT || 3001;
const rounds = new Map();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/round/start', (req, res) => {
  const { moves } = req.body;
  const check = validateMoves(moves);

  if (!check.valid) {
    return res.status(400).json({ error: check.error });
  }

  const cleanMoves = check.cleanedMoves;
  const computerMoveIndex = pickRandomMoveIndex(cleanMoves.length);
  const computerMove = cleanMoves[computerMoveIndex];
  const nonce = generateNonce();
  const hmac = createCommitment(computerMove, nonce);
  const roundId = crypto.randomUUID();

  if (rounds.size >= 1000) {
    const oldestKey = rounds.keys().next().value;
    rounds.delete(oldestKey);
  }

  rounds.set(roundId, {
    moves: cleanMoves,
    computerMoveIndex,
    computerMove,
    nonce,
    hmac,
    played: false,
  });

  res.json({ roundId, hmac });
});

app.post('/api/round/play', (req, res) => {
  const { roundId, playerMoveIndex } = req.body;
  const round = rounds.get(roundId);

  if (!round) {
    return res.status(404).json({ error: 'Round not found. Please start a new round.' });
  }

  if (round.played) {
    return res.status(400).json({ error: 'This round has already been played.' });
  }

  const isValidIndex =
    Number.isInteger(playerMoveIndex) &&
    playerMoveIndex >= 0 &&
    playerMoveIndex < round.moves.length;

  if (!isValidIndex) {
    return res.status(400).json({ error: 'Invalid move selected.' });
  }

  round.played = true;

  const playerMove = round.moves[playerMoveIndex];
  const result = determineResult(round.moves, playerMoveIndex, round.computerMoveIndex);

  res.json({
    playerMove,
    computerMove: round.computerMove,
    result,
    nonce: round.nonce,
    hmac: round.hmac,
  });
});

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDistPath = path.resolve(__dirname, '../client/dist');

if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

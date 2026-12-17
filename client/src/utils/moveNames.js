export const DEFAULT_MOVES = ['Rock', 'Paper', 'Scissors'];

const MOVE_NAME_POOL = [
  'Lizard',
  'Spock',
  'Fire',
  'Water',
  'Lightning',
  'Dragon',
  'Shield',
  'Sword',
  'Shadow',
  'Phoenix',
  'Wizard',
  'Knight',
  'Laser',
  'Meteor',
  'Frost',
  'Storm',
  'Venom',
  'Crystal',
  'Titan',
  'Falcon',
  'Viper',
  'Nova',
  'Blade',
  'Hammer',
  'Arrow',
  'Tornado',
  'Eclipse',
  'Avalanche',
];

const ADJECTIVES = ['Solar', 'Lunar', 'Iron', 'Crimson', 'Azure', 'Golden', 'Cyber', 'Astral'];
const NOUNS = ['Wolf', 'Hawk', 'Fist', 'Bolt', 'Fang', 'Core', 'Star', 'Strike'];

export function generateRandomMoveName(existingMoves = []) {
  const used = new Set(existingMoves.map((name) => name.trim().toLowerCase()));
  const available = MOVE_NAME_POOL.filter((name) => !used.has(name.toLowerCase()));

  if (available.length > 0) {
    const randomIndex = Math.floor(Math.random() * available.length);
    return available[randomIndex];
  }

  for (let i = 0; i < 50; i += 1) {
    const adj = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
    const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
    const candidate = `${adj} ${noun}`;
    if (!used.has(candidate.toLowerCase())) {
      return candidate;
    }
  }

  return `Champion ${existingMoves.length + 1}`;
}

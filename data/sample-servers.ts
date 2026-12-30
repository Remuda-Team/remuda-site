import type { Server } from '../lib/servers.ts';

// Made up, for looking at the page in development. The built site must not contain them.
const rows: [string, string, string, number, number][] = [
  ['Sample Saloon', 'Freeroam', 'en', 48, 64],
  ['Sample Posse Wars', 'Posse battles', 'en', 32, 32],
  ['Sample Frontera', 'Freeroam', 'es', 27, 48],
  ['Sample Steppenritt', 'Roleplay', 'de', 21, 64],
  ['Sample Horse Races', 'Racing', 'en', 16, 16],
  ['Sample Chevauchée', 'Roleplay', 'fr', 11, 32],
  ['Sample Hold the Fort', 'Survival', 'en', 6, 8],
  ['Sample Vaqueiros', 'Freeroam', 'pt', 4, 32],
  ['Sample Server With a Name Long Enough to Wrap Onto a Second Line on Most Screens', 'Freeroam', 'en', 2, 32],
  ['Sample Quiet Ranch', 'Roleplay', 'en', 1, 16],
  ['Sample Empty Town', 'Freeroam', 'en', 0, 64],
  ['Sample Test Range', 'Testing', 'nl', 0, 4],
];

export const sampleServers: Server[] = rows.map(([name, mode, language, players, maxPlayers], i) => (
  { id: `sample-${i}`, name, mode, language, players, maxPlayers, address: `203.0.113.${i + 1}:4000` }
));

export const sampleLabel = 'Sample data';

export type Status = 'Done' | 'Under way' | 'Planned';

const results = 'https://github.com/Remuda-Team/remuda-client/blob/main/docs/results';

// A Done stage needs evidence: an https link to the recorded result in the main repository.
export const stages: { name: string; proves: string; status: Status; icon: string; evidence?: string }[] = [
  { name: 'Into the game', proves: 'Remuda ran inside the game for an hour. Nothing in the game reacted to it.', status: 'Done', icon: 'doors', evidence: `${results}/milestone-0.md` },
  { name: 'Host a session', proves: 'The game hosted a session through our server for about 20 minutes, with one player on one PC.', status: 'Done', icon: 'hall', evidence: `${results}/milestone-1a.md` },
  { name: 'Direct join', proves: 'You go from Remuda into the world, with no menus. Your saves stay untouched.', status: 'Under way', icon: 'signpost' },
  { name: 'Two players', proves: 'Two players see each other walk, ride and shoot, and can share a horse. We need a second PC for this test.', status: 'Planned', icon: 'riders' },
  { name: 'Lua scripting', proves: 'Someone outside the team writes and hosts a small game mode.', status: 'Planned', icon: 'script' },
  { name: 'Free roam', proves: 'Up to 16 players share one world, with the same time and weather.', status: 'Planned', icon: 'compass' },
  { name: 'Server control', proves: 'The server decides whose game runs each town, animal and object.', status: 'Planned', icon: 'badge' },
  { name: 'Classic modes', proves: 'You can play our own versions of Shootout and Gold Rush.', status: 'Planned', icon: 'flag' },
  { name: 'Public release', proves: 'The Remuda Client has a server list, sign-in and signed updates.', status: 'Planned', icon: 'campfire' },
  { name: 'Bigger servers', proves: 'More than 16 players share a server.', status: 'Planned', icon: 'wheel' },
];

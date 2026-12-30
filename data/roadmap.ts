export type Status = 'Done' | 'Under way' | 'Planned';

// A Done stage needs evidence: an https link to the recorded result in the main repository.
export const stages: { name: string; proves: string; status: Status; evidence?: string }[] = [
  { name: 'Into the game', proves: 'The mod runs for thirty minutes without crashing the game.', status: 'Under way' },
  { name: 'Two riders', proves: 'You can watch another player walk, ride and shoot, and it looks right.', status: 'Under way' },
  { name: 'Eight players', proves: 'All on one server, for an hour.', status: 'Planned' },
  { name: 'Lua scripting', proves: 'Server owners can write their own game modes.', status: 'Planned' },
  { name: 'The launcher', proves: 'Sign in with Steam and pick a server.', status: 'Planned' },
  { name: 'Closed test', proves: 'A small group plays it before we decide on a public release.', status: 'Planned' },
];

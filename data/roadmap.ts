export type Status = 'Done' | 'Under way' | 'Planned';

// A Done stage needs evidence: an https link to the recorded result in the main repository.
export const stages: { name: string; proves: string; status: Status; icon: string; evidence?: string }[] = [
  { name: 'Into the game', proves: 'The mod runs for thirty minutes without crashing the game.', status: 'Under way', icon: 'doors' },
  { name: 'Two riders', proves: 'You can watch another player walk, ride and shoot, and it looks right.', status: 'Under way', icon: 'riders' },
  { name: 'Original game modes', proves: "You can join one of the game's own modes with other people and play a match to the end.", status: 'Under way', icon: 'flag' },
  { name: 'Eight players', proves: 'Eight people can play on one server for an hour.', status: 'Planned', icon: 'wheel' },
  { name: 'Lua scripting', proves: 'Server owners can write their own game modes.', status: 'Planned', icon: 'script' },
  { name: 'The launcher', proves: 'You can sign in with Steam and pick a server.', status: 'Planned', icon: 'signpost' },
  { name: 'Closed test', proves: 'A small group plays it before we decide on a public release.', status: 'Planned', icon: 'campfire' },
];

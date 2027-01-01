import type { Status } from './roadmap.ts';

/** `icon` is a name from icons.ts, for the systems that show them. */
export interface Feature { name: string; text: string; status: Status; icon?: string }

// New entries need the owner's yes: this list is a public promise. Text may contain `code` marks.
export const systems: { name: string; features: Feature[] }[] = [
  {
    name: 'In the game',
    features: [
      { name: 'Other players', text: 'See other players walk, ride and shoot. We have not tested this with two PCs yet.', status: 'Under way', icon: 'riders' },
      { name: 'Classic game modes', text: 'The PC release does not include the original modes, so we will write our own versions.', status: 'Planned', icon: 'flag' },
      { name: 'Combat', text: 'Shoot, take damage, die and respawn.', status: 'Planned', icon: 'revolver' },
      { name: 'Lasso', text: 'Lasso other players.', status: 'Planned', icon: 'lasso' },
      { name: 'Time and weather', text: 'The server sets the time and weather, so they are the same for everyone.', status: 'Planned', icon: 'storm' },
      { name: 'Text chat', text: 'Chat is built in, so servers do not have to add their own.', status: 'Planned', icon: 'talk' },
      { name: 'Voice chat', text: 'Talk to the players near you.', status: 'Planned', icon: 'trumpet' },
      { name: 'Townspeople', text: 'Everyone on the server sees the same townspeople.', status: 'Planned', icon: 'folk' },
    ],
  },
  {
    name: 'Servers',
    features: [
      { name: 'Remuda Server', text: 'Host your own server, first on Windows and later on Linux. Today it accepts only players on the same PC.', status: 'Under way' },
      { name: 'Movement checks', text: 'The server rejects impossible movement, like crossing the map in a second.', status: 'Planned' },
      { name: 'Nearby updates', text: 'Your game gets updates only about the players near you.', status: 'Planned' },
      { name: 'Server keys', text: 'A free key puts your server in the server list. Without one, players can still join by address.', status: 'Planned' },
      { name: 'Admin tools', text: 'Kick and ban players, and set permissions for your staff.', status: 'Planned' },
    ],
  },
  {
    name: 'Scripting',
    features: [
      { name: 'Lua resources', text: 'Write game modes and features in Lua and load them on your server.', status: 'Planned', icon: 'lua' },
      { name: 'Events', text: 'Send messages between scripts on the server and in the game.', status: 'Planned', icon: 'bell' },
      { name: 'Free roam sample', text: 'Copy a small game mode that works, and build on it.', status: 'Planned', icon: 'compass' },
      { name: 'Menus and HUDs', text: 'Build menus and HUDs with markup and styles like HTML and CSS.', status: 'Planned', icon: 'cards' },
      { name: 'Custom models and maps', text: 'We want servers to add their own, but we do not know how to load them yet.', status: 'Planned', icon: 'map' },
      { name: 'Packaging', text: 'Put a resource in one file so you can share it.', status: 'Planned', icon: 'crate' },
      { name: 'SDK', text: 'Use a public API to build resources and tools.', status: 'Planned', icon: 'anvil' },
    ],
  },
  {
    name: 'Remuda Client',
    features: [
      { name: 'Server browser', text: 'Find a server, see your ping and save your favorites.', status: 'Planned' },
      { name: 'Direct connect', text: 'Type the address of a server to join it.', status: 'Planned' },
      { name: 'Steam sign-in', text: 'You sign in on the Steam website, so we never see your password.', status: 'Planned' },
      { name: 'Updates', text: 'The Remuda Client keeps the mod up to date.', status: 'Planned' },
      { name: 'Version check', text: 'Remuda does not load into a game version that it does not know. The test launcher does this today.', status: 'Under way' },
    ],
  },
];

export const underWay = systems.flatMap(system => system.features).filter(feature => feature.status === 'Under way');

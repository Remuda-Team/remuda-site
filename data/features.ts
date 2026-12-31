import type { Status } from './roadmap.ts';

/** `icon` is a name from icons.ts, for the systems that show them. */
export interface Feature { name: string; text: string; status: Status; icon?: string }

// New entries need the owner's yes: this list is a public promise. Text may contain `code` marks.
export const systems: { name: string; features: Feature[] }[] = [
  {
    name: 'In the game',
    features: [
      { name: 'Other players', text: 'See other players walk, run and ride around you.', status: 'Under way', icon: 'riders' },
      { name: 'Original game modes', text: "Play the game's own multiplayer modes, including free roam.", status: 'Under way', icon: 'flag' },
      { name: 'Combat', text: 'Shoot, take damage, die and respawn. The server checks the hits.', status: 'Planned', icon: 'revolver' },
      { name: 'Lasso', text: 'Lasso other players.', status: 'Planned', icon: 'lasso' },
      { name: 'Time and weather', text: "The server sets both, so they're the same for everyone.", status: 'Planned', icon: 'storm' },
      { name: 'Text chat', text: "Built in, so servers don't have to add their own.", status: 'Planned', icon: 'talk' },
      { name: 'Voice chat', text: 'Talk to the players near you.', status: 'Planned', icon: 'trumpet' },
      { name: 'Townsfolk', text: 'Everyone on the server sees the same NPCs.', status: 'Under way', icon: 'folk' },
    ],
  },
  {
    name: 'Servers',
    features: [
      { name: 'Dedicated server', text: 'Host your own on Windows or Linux with one command, `remuda serve`.', status: 'Planned' },
      { name: 'Movement checks', text: 'The server rejects impossible movement, like crossing the map in a second.', status: 'Under way' },
      { name: 'Nearby updates', text: 'Your game only gets updates about players near you.', status: 'Under way' },
      { name: 'Server keys', text: 'Keys are free. You need one to show up in the server list, but players can still join by address without it.', status: 'Planned' },
      { name: 'Admin tools', text: 'Kick and ban players, and set permissions for your staff.', status: 'Planned' },
    ],
  },
  {
    name: 'Scripting',
    features: [
      { name: 'Lua resources', text: 'Write game modes and features in Lua and load them on your server.', status: 'Planned', icon: 'lua' },
      { name: 'Events', text: 'Send messages between scripts on the server and in the game.', status: 'Planned', icon: 'bell' },
      { name: 'Freeroam sample', text: 'A small working game mode you can copy and build on.', status: 'Planned', icon: 'compass' },
      { name: 'Menus and HUDs', text: 'Build your own menus and HUDs as web pages.', status: 'Planned', icon: 'cards' },
      { name: 'Custom models and maps', text: "We want servers to be able to add their own, but we haven't worked out how to load them yet.", status: 'Planned', icon: 'map' },
      { name: 'Packaging', text: 'Bundle a resource with `remuda pack` so you can share it.', status: 'Planned', icon: 'crate' },
      { name: 'SDK', text: 'A public API for building resources and tools.', status: 'Planned', icon: 'anvil' },
    ],
  },
  {
    name: 'Launcher',
    features: [
      { name: 'Server browser', text: 'Find a server, check your ping and save your favourites.', status: 'Planned' },
      { name: 'Direct connect', text: 'Join a server by typing in its address.', status: 'Planned' },
      { name: 'Steam sign-in', text: "You sign in on Steam's own page, so we never see your password.", status: 'Planned' },
      { name: 'Updates', text: 'The launcher keeps the mod up to date.', status: 'Planned' },
      { name: 'Version check', text: "If a game update breaks something, Remuda won't load until we've caught up.", status: 'Planned' },
    ],
  },
];

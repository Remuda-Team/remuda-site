import type { Status } from './roadmap.ts';

// New entries need the owner's yes: this list is a public promise. Text may contain `code` marks.
export const systems: { name: string; features: { name: string; text: string; status: Status }[] }[] = [
  {
    name: 'In the game',
    features: [
      { name: 'Other players', text: 'See them walk, run and ride around you.', status: 'Under way' },
      { name: 'Combat', text: 'Shooting, damage, death and respawning. The server checks the hits.', status: 'Planned' },
      { name: 'Lasso', text: 'Yes, on other players.', status: 'Planned' },
      { name: 'Time and weather', text: 'Set by the server, so everyone gets the same storm.', status: 'Planned' },
      { name: 'Text chat', text: 'Built in.', status: 'Planned' },
      { name: 'Voice chat', text: 'Talk to the players near you.', status: 'Planned' },
      { name: 'Townsfolk', text: 'Off at first. Syncing them is a big job of its own.', status: 'Planned' },
    ],
  },
  {
    name: 'Servers',
    features: [
      { name: 'Dedicated server', text: 'Runs on Windows or Linux with one command, `remuda serve`.', status: 'Planned' },
      { name: 'Movement checks', text: 'The server throws out impossible movement, like crossing the map in a second.', status: 'Under way' },
      { name: 'Nearby updates', text: 'You only receive players who are close enough to matter.', status: 'Under way' },
      { name: 'Server keys', text: 'Free. You need one to appear in the list, but people can join by address without it.', status: 'Planned' },
      { name: 'Admin tools', text: 'Kick, ban, and choose who on your team can do what.', status: 'Planned' },
    ],
  },
  {
    name: 'Scripting',
    features: [
      { name: 'Lua resources', text: 'Write game modes and features in Lua, then load them on your server.', status: 'Planned' },
      { name: 'Events', text: 'Scripts on the server and in the game can send each other messages.', status: 'Planned' },
      { name: 'Freeroam sample', text: 'A small working game mode to copy from.', status: 'Planned' },
      { name: 'Menus and HUDs', text: 'Scripts can draw their own.', status: 'Planned' },
      { name: 'Custom models and maps', text: 'We want servers to be able to add their own. We still have to work out how to load them.', status: 'Planned' },
      { name: 'Packaging', text: '`remuda pack` bundles a resource so you can share it.', status: 'Planned' },
      { name: 'SDK', text: 'A public API for people making resources and tools.', status: 'Planned' },
    ],
  },
  {
    name: 'Launcher',
    features: [
      { name: 'Server browser', text: 'With ping and favourites.', status: 'Planned' },
      { name: 'Direct connect', text: 'Type an address and join.', status: 'Planned' },
      { name: 'Steam sign-in', text: "It happens on Steam's own page. We never see your password.", status: 'Planned' },
      { name: 'Updates', text: 'The launcher keeps the mod up to date.', status: 'Planned' },
      { name: 'Version check', text: "If a game update breaks something, Remuda refuses to load until we've caught up.", status: 'Planned' },
    ],
  },
];

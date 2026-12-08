// BLACKNET default panel catalogue.
// Edit `name`, `description`, `price` (one-time INR price), and `active` here.
// Monthly renewal is always computed by the app as exactly 50% of `price`.
export const DEFAULT_PANELS = [
  {
    id: 'BN-001',
    name: 'HEADSHOT_LAB',
    description: 'A fair-play aim practice planner for deliberate, in-game training-ground drills. No aim assistance or game modification.',
    price: 1000,
    active: true,
  },
  {
    id: 'BN-002',
    name: 'SURVIVAL_PROTOCOL',
    description: 'A tactical preparation checklist for positioning, awareness, and decision-making. No invulnerability or gameplay advantage.',
    price: 2000,
    active: true,
  },
  {
    id: 'BN-003',
    name: 'BOT_MATCH_PLANNER',
    description: 'A manual practice-session planner and match journal. It never queues, controls, or automates Free Fire.',
    price: 3000,
    active: true,
  },
  {
    id: 'BN-004',
    name: 'FAIR_PLAY_GUARD',
    description: 'An account-safety and fair-play guide with official-channel reporting and appeal preparation. No report evasion.',
    price: 4000,
    active: true,
  },
  {
    id: 'BN-005',
    name: 'LOADOUT_INTEL',
    description: 'A personal loadout, map-preparation, and improvement journal for planning your next legitimate match.',
    price: 5000,
    active: true,
  },
];

// Edit the companion tool label, checklist items, and safety note by product ID.
export const PANEL_COMPANIONS = {
  'BN-001': {
    label: 'AIM PRACTICE / FAIR PLAY',
    tasks: [
      'Warm up in the in-game training area before a live match.',
      'Run a short, deliberate aim drill using only normal in-game controls.',
      'Review crosshair placement and note one adjustment for next session.',
    ],
    tip: 'Practice guide only. This tool cannot target, aim, or interact with the game.',
  },
  'BN-002': {
    label: 'SURVIVAL / MATCH PREPARATION',
    tasks: [
      'Choose a drop plan that fits your squad and comfort level.',
      'Agree on a regroup point and communication plan.',
      'After the match, note one positioning decision you would change.',
    ],
    tip: 'A strategy checklist—not invulnerability, automation, or an in-game overlay.',
  },
  'BN-003': {
    label: 'MANUAL PRACTICE / SESSION LOG',
    tasks: [
      'Open a supported in-game training or practice mode yourself.',
      'Pick one skill to focus on and set a short session goal.',
      'Log what you learned after the session; matchmaking stays manual.',
    ],
    tip: 'Planner and journal only. It cannot launch, queue, or automate matches.',
  },
  'BN-004': {
    label: 'ACCOUNT SECURITY / FAIR PLAY',
    tasks: [
      'Use a unique password and never share account credentials.',
      'Keep the game client unmodified and avoid unauthorized tools.',
      'For a genuine issue, document facts and use official support channels.',
    ],
    tip: 'This guide does not conceal behavior, block reports, or bypass game enforcement.',
  },
  'BN-005': {
    label: 'LOADOUT / PERSONAL REVIEW',
    tasks: [
      'Write down a loadout you want to try using normal game options.',
      'Set a map or team-play objective before your next match.',
      'Review the result and keep one lesson for your next session.',
    ],
    tip: 'Private planning notes only. No game data is accessed or changed.',
  },
};

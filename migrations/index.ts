import * as migration_20261130_230616_initial from './20261130_230616_initial';

export const migrations = [
  {
    up: migration_20261130_230616_initial.up,
    down: migration_20261130_230616_initial.down,
    name: '20261130_230616_initial'
  },
];

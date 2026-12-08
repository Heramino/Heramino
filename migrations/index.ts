import * as migration_20261130_230616_initial from './20261130_230616_initial';
import * as migration_20261208_231019_add_shipstation_fields from './20261208_231019_add_shipstation_fields';

export const migrations = [
  {
    up: migration_20261130_230616_initial.up,
    down: migration_20261130_230616_initial.down,
    name: '20261130_230616_initial',
  },
  {
    up: migration_20261208_231019_add_shipstation_fields.up,
    down: migration_20261208_231019_add_shipstation_fields.down,
    name: '20261208_231019_add_shipstation_fields'
  },
];

/**
 * What the mod keeps in $.state, so a hot reload (a /config change) does not forget an owed compaction.
 * `floor`: the tokens a compaction left (its summary, the system prompt, the tools); levels below it move up by it.
 * `isFloorDue`: the next turn end measures the floor.
 */
export type Owed = { isDue: boolean; isResumeWanted: boolean; isVetoed: boolean; floor: number; isFloorDue: boolean }

/**
 * What another plugin (flightdeck) draws on its context bar: the levels as this session uses them (fitted to its
 * window, lifted over the floor), in tokens, and `isDue` once a checkpoint is saved and the compaction waits for
 * the turn end. `isEnabled` false: the mod is off in /config and the levels mean nothing.
 */
export type Gauge = { isEnabled: boolean; taskCheckAt: number; decideAt: number; mustAt: number; forceAt: number; isDue: boolean }

declare module 'claude-code' {
  interface PluginState {
    'auto-checkpoint': { owed: Owed; gauge: Gauge }
  }
}

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The replication state of the replica. Valid values are InProgress, InSync, and Inconsistent. */
export const StateReplicationStatus = {
  InProgress: "InProgress",
  InSync: "InSync",
  Inconsistent: "Inconsistent",
} as const;
export type StateReplicationStatus =
  | (typeof StateReplicationStatus)[keyof typeof StateReplicationStatus]
  | (string & {});

export const stateReplicationStatusSchema: EnumSchema<StateReplicationStatus> =
  s.enumOf<StateReplicationStatus>(StateReplicationStatus);

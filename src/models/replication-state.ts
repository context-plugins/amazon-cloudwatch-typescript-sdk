import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The overall replication state of the canary across all replica locations. This field is present
 * only for the primary location canary. Valid values are InProgress, InSync, and Inconsistent.
 */
export const ReplicationState = {
  InProgress: "InProgress",
  InSync: "InSync",
  Inconsistent: "Inconsistent",
} as const;
export type ReplicationState = (typeof ReplicationState)[keyof typeof ReplicationState] | (string & {});

export const replicationStateSchema: EnumSchema<ReplicationState> =
  s.enumOf<ReplicationState>(ReplicationState);

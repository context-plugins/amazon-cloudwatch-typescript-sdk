import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateReplicationStatusSchema, type StateReplicationStatus } from "./state-replication-status.js";

export type ReplicationStatus = {
  /**
   * The replication state of the replica. Valid values are InProgress, InSync, and Inconsistent.
   */
  state?: StateReplicationStatus;
  /** A description that provides more detail about the current replication state. */
  stateReason?: string;
  /** A code that provides more detail about the current replication state. */
  stateReasonCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationStatusSchema: Schema<ReplicationStatus> = s.object<ReplicationStatus>(
  {
    state: s.optional(s.lazy(() => stateReplicationStatusSchema)),
    stateReason: s.optional(s.string()),
    stateReasonCode: s.optional(s.string()),
    _keysMap: {
      state: "State",
      stateReason: "StateReason",
      stateReasonCode: "StateReasonCode",
    },
  },
  { additionalProperties: s.json() },
);

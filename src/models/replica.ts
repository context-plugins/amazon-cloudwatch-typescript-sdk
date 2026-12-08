import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { canaryStateSchema, type CanaryState } from "./canary-state.js";
import { replicationStatusSchema, type ReplicationStatus } from "./replication-status.js";
import { vpcConfigOutputSchema, type VpcConfigOutput } from "./vpc-config-output.js";

export type Replica = {
  /** The Amazon Web Services Region where this replica is located. */
  location?: string;
  replicationStatus?: ReplicationStatus;
  /** The current state of the canary in this replica location. */
  canaryState?: CanaryState;
  /** The date and time that the replica was last modified. */
  lastModified?: Date;
  vpcConfig?: VpcConfigOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicaSchema: Schema<Replica> = s.object<Replica>(
  {
    location: s.optional(s.string()),
    replicationStatus: s.optional(s.lazy(() => replicationStatusSchema)),
    canaryState: s.optional(s.lazy(() => canaryStateSchema)),
    lastModified: s.optional(s.dateTime()),
    vpcConfig: s.optional(s.lazy(() => vpcConfigOutputSchema)),
    _keysMap: {
      location: "Location",
      replicationStatus: "ReplicationStatus",
      canaryState: "CanaryState",
      lastModified: "LastModified",
      vpcConfig: "VpcConfig",
    },
  },
  { additionalProperties: s.json() },
);

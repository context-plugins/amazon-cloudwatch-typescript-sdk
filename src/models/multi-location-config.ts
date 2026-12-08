import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationTypeSchema, type LocationType } from "./location-type.js";
import { replicaSchema, type Replica } from "./replica.js";
import { replicationStateSchema, type ReplicationState } from "./replication-state.js";

export type MultiLocationConfig = {
  /**
   * Indicates whether this canary is the Primary or a Replica in the multi-location configuration.
   */
  locationType?: LocationType;
  /** The Amazon Web Services Region where the primary canary is located. */
  primaryLocation?: string;
  /**
   * A list of replicas for this canary. This field is present only for the primary location canary.
   */
  replicas?: Replica[];
  /**
   * The overall replication state of the canary across all replica locations. This field is present
   * only for the primary location canary. Valid values are InProgress, InSync, and Inconsistent.
   */
  replicationState?: ReplicationState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiLocationConfigSchema: Schema<MultiLocationConfig> = s.object<MultiLocationConfig>(
  {
    locationType: s.optional(s.lazy(() => locationTypeSchema)),
    primaryLocation: s.optional(s.string()),
    replicas: s.optional(s.array(s.lazy(() => replicaSchema))),
    replicationState: s.optional(s.lazy(() => replicationStateSchema)),
    _keysMap: {
      locationType: "LocationType",
      primaryLocation: "PrimaryLocation",
      replicas: "Replicas",
      replicationState: "ReplicationState",
    },
  },
  { additionalProperties: s.json() },
);

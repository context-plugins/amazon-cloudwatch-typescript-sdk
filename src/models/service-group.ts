import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceGroup = {
  /** The name of the grouping attribute, such as BusinessUnit or Environment. */
  groupName: string;
  /** The value of the grouping attribute for this service, such as Payments or Production. */
  groupValue: string;
  /** The source of the grouping attribute, such as TAG, OTEL, or DEFAULT. */
  groupSource: string;
  /**
   * A unique identifier for this grouping attribute value, used for filtering and API operations.
   */
  groupIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceGroupSchema: Schema<ServiceGroup> = s.object<ServiceGroup>(
  {
    groupName: s.string(),
    groupValue: s.string(),
    groupSource: s.string(),
    groupIdentifier: s.string(),
    _keysMap: {
      groupName: "GroupName",
      groupValue: "GroupValue",
      groupSource: "GroupSource",
      groupIdentifier: "GroupIdentifier",
    },
  },
  { additionalProperties: s.json() },
);

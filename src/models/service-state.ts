import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeFilterSchema, type AttributeFilter } from "./attribute-filter.js";
import { changeEventSchema, type ChangeEvent } from "./change-event.js";

export type ServiceState = {
  /** The attribute filters that were applied when retrieving this service state information. */
  attributeFilters?: AttributeFilter[];
  /**
   * The key attributes that identify this service, including Type, Name, and Environment
   * information.
   */
  service: Record<string, string>;
  /**
   * An array containing the most recent change events for this service, such as deployments, with
   * information about when they occurred and who initiated them.
   */
  latestChangeEvents: ChangeEvent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceStateSchema: Schema<ServiceState> = s.object<ServiceState>(
  {
    attributeFilters: s.optional(s.array(s.lazy(() => attributeFilterSchema))),
    service: s.record(s.string(), s.string()),
    latestChangeEvents: s.array(s.lazy(() => changeEventSchema)),
    _keysMap: {
      attributeFilters: "AttributeFilters",
      service: "Service",
      latestChangeEvents: "LatestChangeEvents",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appMonitorDetailsSchema, type AppMonitorDetails } from "./app-monitor-details.js";
import { rumEventSchema, type RumEvent } from "./rum-event.js";
import { userDetailsSchema, type UserDetails } from "./user-details.js";

export type AppmonitorsRequest = {
  /** A unique identifier for this batch of RUM event data. */
  batchId: string;
  appMonitorDetails: AppMonitorDetails;
  userDetails: UserDetails;
  /** An array of structures that contain the telemetry event data. */
  rumEvents: RumEvent[];
  /**
   * If the app monitor uses a resource-based policy that requires PutRumEvents requests to specify
   * a certain alias, specify that alias here. This alias will be compared to the rum:alias context
   * key in the resource-based policy. For more information, see Using resource-based policies with
   * CloudWatch RUM.
   */
  alias?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appmonitorsRequestSchema: Schema<AppmonitorsRequest> = s.object<AppmonitorsRequest>(
  {
    batchId: s.string(),
    appMonitorDetails: appMonitorDetailsSchema,
    userDetails: userDetailsSchema,
    rumEvents: s.array(s.lazy(() => rumEventSchema)),
    alias: s.optional(s.string()),
    _keysMap: {
      batchId: "BatchId",
      appMonitorDetails: "AppMonitorDetails",
      userDetails: "UserDetails",
      rumEvents: "RumEvents",
      alias: "Alias",
    },
  },
  { additionalProperties: s.json() },
);

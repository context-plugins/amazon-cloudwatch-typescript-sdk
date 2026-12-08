import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { browserTypeCanaryRunSchema, type BrowserTypeCanaryRun } from "./browser-type-canary-run.js";
import {
  canaryDryRunConfigOutputSchema,
  type CanaryDryRunConfigOutput,
} from "./canary-dry-run-config-output.js";
import { canaryRunStatusSchema, type CanaryRunStatus } from "./canary-run-status.js";
import { canaryRunTimelineSchema, type CanaryRunTimeline } from "./canary-run-timeline.js";

export type CanaryRun = {
  /** A unique ID that identifies this canary run. */
  id?: string;
  /** The ID of the scheduled canary run. */
  scheduledRunId?: string;
  /** The count in number of the retry attempt. */
  retryAttempt?: number;
  /** The name of the canary. */
  name?: string;
  status?: CanaryRunStatus;
  timeline?: CanaryRunTimeline;
  /**
   * The location where the canary stored artifacts from the run. Artifacts include the log file,
   * screenshots, and HAR files.
   */
  artifactS3Location?: string;
  dryRunConfig?: CanaryDryRunConfigOutput;
  /** The browser type associated with this canary run. */
  browserType?: BrowserTypeCanaryRun;
  /** The Amazon Web Services Region where this canary run was executed. */
  location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canaryRunSchema: Schema<CanaryRun> = s.object<CanaryRun>(
  {
    id: s.optional(s.string()),
    scheduledRunId: s.optional(s.string()),
    retryAttempt: s.optional(s.int()),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => canaryRunStatusSchema)),
    timeline: s.optional(s.lazy(() => canaryRunTimelineSchema)),
    artifactS3Location: s.optional(s.string()),
    dryRunConfig: s.optional(s.lazy(() => canaryDryRunConfigOutputSchema)),
    browserType: s.optional(s.lazy(() => browserTypeCanaryRunSchema)),
    location: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      scheduledRunId: "ScheduledRunId",
      retryAttempt: "RetryAttempt",
      name: "Name",
      status: "Status",
      timeline: "Timeline",
      artifactS3Location: "ArtifactS3Location",
      dryRunConfig: "DryRunConfig",
      browserType: "BrowserType",
      location: "Location",
    },
  },
  { additionalProperties: s.json() },
);

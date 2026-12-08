import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adaptationSpeedSchema, type AdaptationSpeed } from "./adaptation-speed.js";
import {
  outlierFilteringStrengthSchema,
  type OutlierFilteringStrength,
} from "./outlier-filtering-strength.js";
import { rangeSchema, type Range } from "./range.js";

export type AnomalyDetectorConfiguration = {
  /**
   * An array of time ranges to exclude from use when the anomaly detection model is trained. Use
   * this to make sure that events that could cause unusual values for the metric, such as
   * deployments, aren't used when CloudWatch creates the model.
   */
  excludedTimeRanges?: Range[];
  /**
   * The time zone to use for the metric. This is useful to enable the model to automatically
   * account for daylight savings time changes if the metric is sensitive to such time changes. To
   * specify a time zone, use the name of the time zone as specified in the standard tz database.
   * For more information, see tz database.
   */
  metricTimezone?: string;
  /**
   * The speed at which the anomaly detection model adapts to sustained changes in the metric's
   * baseline. Faster adaptation lets the model track shifting workloads sooner, but increases the
   * chance that the model treats a real, lasting change as normal. Valid values: FAST - The model
   * adapts quickly to sustained changes in the baseline. NORMAL - The model adapts at a moderate
   * pace. This is the default value. SLOW - The model adapts slowly, reducing the risk of treating
   * a real change as normal.
   */
  adaptationSpeed?: AdaptationSpeed;
  /**
   * The aggressiveness with which CloudWatch filters outliers from the metric data that the anomaly
   * detection model uses. Stronger filtering excludes more extreme values, which can produce a
   * tighter band of expected values but may also suppress legitimate spikes. Valid values: MINIMAL
   * - Excludes only the most extreme outliers. MODERATE - Excludes a moderate range of outliers.
   * This is the default value. STRICT - Excludes a wider range of outliers, which can suppress
   * legitimate spikes.
   */
  outlierFilteringStrength?: OutlierFilteringStrength;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const anomalyDetectorConfigurationSchema: Schema<AnomalyDetectorConfiguration> =
  s.object<AnomalyDetectorConfiguration>(
    {
      excludedTimeRanges: s.optional(s.array(s.lazy(() => rangeSchema))),
      metricTimezone: s.optional(s.string()),
      adaptationSpeed: s.optional(s.lazy(() => adaptationSpeedSchema)),
      outlierFilteringStrength: s.optional(s.lazy(() => outlierFilteringStrengthSchema)),
      _keysMap: {
        excludedTimeRanges: "ExcludedTimeRanges",
        metricTimezone: "MetricTimezone",
        adaptationSpeed: "AdaptationSpeed",
        outlierFilteringStrength: "OutlierFilteringStrength",
      },
    },
    { additionalProperties: s.json() },
  );

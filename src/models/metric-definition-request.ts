import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricDefinitionRequest = {
  /**
   * The name for the metric that is defined in this structure. For custom metrics, you can specify
   * any name that you like. For extended metrics, valid values are the following:
   * PerformanceNavigationDuration PerformanceResourceDuration NavigationSatisfiedTransaction
   * NavigationToleratedTransaction NavigationFrustratedTransaction WebVitalsCumulativeLayoutShift
   * WebVitalsFirstInputDelay WebVitalsLargestContentfulPaint JsErrorCount HttpErrorCount
   * SessionCount
   */
  name: string;
  /**
   * The field within the event object that the metric value is sourced from. If you omit this
   * field, a hardcoded value of 1 is pushed as the metric value. This is useful if you want to
   * count the number of events that the filter catches. If this metric is sent to CloudWatch
   * Evidently, this field will be passed to Evidently raw. Evidently will handle data extraction
   * from the event.
   */
  valueKey?: string;
  /**
   * The CloudWatch metric unit to use for this metric. If you omit this field, the metric is
   * recorded with no unit.
   */
  unitLabel?: string;
  /**
   * Use this field only if you are sending the metric to CloudWatch. This field is a map of field
   * paths to dimension names. It defines the dimensions to associate with this metric in
   * CloudWatch. For extended metrics, valid values for the entries in this field are the following:
   * "metadata.pageId": "PageId" "metadata.browserName": "BrowserName" "metadata.deviceType":
   * "DeviceType" "metadata.osName": "OSName" "metadata.countryCode": "CountryCode"
   * "event_details.fileType": "FileType" For both extended metrics and custom metrics, all
   * dimensions listed in this field must also be included in EventPattern.
   */
  dimensionKeys?: Record<string, string>;
  /**
   * The pattern that defines the metric, specified as a JSON object. RUM checks events that happen
   * in a user's session against the pattern, and events that match the pattern are sent to the
   * metric destination. When you define extended metrics, the metric definition is not valid if
   * EventPattern is omitted. Example event patterns: '{ "event_type":
   * ["com.amazon.rum.js_error_event"], "metadata": { "browserName": [ "Chrome", "Safari" ], } }' '{
   * "event_type": ["com.amazon.rum.performance_navigation_event"], "metadata": { "browserName": [
   * "Chrome", "Firefox" ] }, "event_details": { "duration": [{ "numeri
   */
  eventPattern?: string;
  /**
   * If this structure is for a custom metric instead of an extended metrics, use this parameter to
   * define the metric namespace for that custom metric. Do not specify this parameter if this
   * structure is for an extended metric. You cannot use any string that starts with AWS/ for your
   * namespace.
   */
  namespace?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricDefinitionRequestSchema: Schema<MetricDefinitionRequest> =
  s.object<MetricDefinitionRequest>(
    {
      name: s.string(),
      valueKey: s.optional(s.string()),
      unitLabel: s.optional(s.string()),
      dimensionKeys: s.optional(s.record(s.string(), s.string())),
      eventPattern: s.optional(s.string()),
      namespace: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        valueKey: "ValueKey",
        unitLabel: "UnitLabel",
        dimensionKeys: "DimensionKeys",
        eventPattern: "EventPattern",
        namespace: "Namespace",
      },
    },
    { additionalProperties: s.json() },
  );

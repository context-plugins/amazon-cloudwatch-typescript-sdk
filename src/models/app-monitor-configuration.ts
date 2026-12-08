import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AppMonitorConfiguration = {
  /**
   * The ID of the Amazon Cognito identity pool that is used to authorize the sending of data to
   * RUM.
   */
  identityPoolId?: string;
  /**
   * A list of URLs in your website or application to exclude from RUM data collection. You can't
   * include both ExcludedPages and IncludedPages in the same operation.
   */
  excludedPages?: string[];
  /**
   * If this app monitor is to collect data from only certain pages in your application, this
   * structure lists those pages. You can't include both ExcludedPages and IncludedPages in the same
   * operation.
   */
  includedPages?: string[];
  /**
   * A list of pages in your application that are to be displayed with a "favorite" icon in the
   * CloudWatch RUM console.
   */
  favoritePages?: string[];
  /**
   * Specifies the portion of user sessions to use for RUM data collection. Choosing a higher
   * portion gives you more data but also incurs more costs. The range for this value is 0 to 1
   * inclusive. Setting this to 1 means that 100% of user sessions are sampled, and setting it to
   * 0.1 means that 10% of user sessions are sampled. If you omit this parameter, the default of 0.1
   * is used, and 10% of sessions will be sampled.
   */
  sessionSampleRate?: number;
  /**
   * The ARN of the guest IAM role that is attached to the Amazon Cognito identity pool that is used
   * to authorize the sending of data to RUM. It is possible that an app monitor does not have a
   * value for GuestRoleArn. For example, this can happen when you use the console to create an app
   * monitor and you allow CloudWatch RUM to create a new identity pool for Authorization. In this
   * case, GuestRoleArn is not present in the GetAppMonitor response because it is not stored by the
   * service. If this issue affects you, you can take one of the following steps: Use the Cloud
   * Development Kit (CDK) to create an i
   */
  guestRoleArn?: string;
  /**
   * If you set this to true, the RUM web client sets two cookies, a session cookie and a user
   * cookie. The cookies allow the RUM web client to collect data relating to the number of users an
   * application has and the behavior of the application across a sequence of events. Cookies are
   * stored in the top-level domain of the current page.
   */
  allowCookies?: boolean;
  /**
   * An array that lists the types of telemetry data that this app monitor is to collect. errors
   * indicates that RUM collects data about unhandled JavaScript errors raised by your application.
   * performance indicates that RUM collects performance data about how your application and its
   * resources are loaded and rendered. This includes Core Web Vitals. http indicates that RUM
   * collects data about HTTP errors thrown by your application.
   */
  telemetries?: string[];
  /**
   * If you set this to true, RUM enables X-Ray tracing for the user sessions that RUM samples. RUM
   * adds an X-Ray trace header to allowed HTTP requests. It also records an X-Ray segment for
   * allowed HTTP requests. You can see traces and segments from these user sessions in the X-Ray
   * console and the CloudWatch ServiceLens console. For more information, see What is X-Ray?
   */
  enableXRay?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appMonitorConfigurationSchema: Schema<AppMonitorConfiguration> =
  s.object<AppMonitorConfiguration>(
    {
      identityPoolId: s.optional(s.string()),
      excludedPages: s.optional(s.array(s.string())),
      includedPages: s.optional(s.array(s.string())),
      favoritePages: s.optional(s.array(s.string())),
      sessionSampleRate: s.optional(s.float64()),
      guestRoleArn: s.optional(s.string()),
      allowCookies: s.optional(s.boolean()),
      telemetries: s.optional(s.array(s.string())),
      enableXRay: s.optional(s.boolean()),
      _keysMap: {
        identityPoolId: "IdentityPoolId",
        excludedPages: "ExcludedPages",
        includedPages: "IncludedPages",
        favoritePages: "FavoritePages",
        sessionSampleRate: "SessionSampleRate",
        guestRoleArn: "GuestRoleArn",
        allowCookies: "AllowCookies",
        telemetries: "Telemetries",
        enableXRay: "EnableXRay",
      },
    },
    { additionalProperties: s.json() },
  );

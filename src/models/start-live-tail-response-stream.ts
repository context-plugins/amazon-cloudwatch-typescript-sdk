import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { liveTailSessionStartSchema, type LiveTailSessionStart } from "./live-tail-session-start.js";
import { liveTailSessionUpdateSchema, type LiveTailSessionUpdate } from "./live-tail-session-update.js";
import {
  sessionStreamingExceptionSchema,
  type SessionStreamingException,
} from "./session-streaming-exception.js";
import { sessionTimeoutExceptionSchema, type SessionTimeoutException } from "./session-timeout-exception.js";

/** Exactly one member is set. */
export type StartLiveTailResponseStream = {
  sessionStart?: LiveTailSessionStart;
  sessionUpdate?: LiveTailSessionUpdate;
  sessionTimeoutException?: SessionTimeoutException;
  sessionStreamingException?: SessionStreamingException;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startLiveTailResponseStreamSchema: Schema<StartLiveTailResponseStream> =
  s.object<StartLiveTailResponseStream>(
    {
      sessionStart: s.optional(s.lazy(() => liveTailSessionStartSchema)),
      sessionUpdate: s.optional(s.lazy(() => liveTailSessionUpdateSchema)),
      sessionTimeoutException: s.optional(s.lazy(() => sessionTimeoutExceptionSchema)),
      sessionStreamingException: s.optional(s.lazy(() => sessionStreamingExceptionSchema)),
      _keysMap: {
        sessionTimeoutException: "SessionTimeoutException",
        sessionStreamingException: "SessionStreamingException",
      },
    },
    { additionalProperties: s.json() },
  );

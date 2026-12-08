import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateVariantCuirjmSchema, type StateVariantCuirjm } from "./state-variant-cuirjm.js";

export type CreateScheduledQueryResponse = {
  /** The ARN of the created scheduled query. */
  scheduledQueryArn?: string;
  /** The current state of the scheduled query. */
  state?: StateVariantCuirjm;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createScheduledQueryResponseSchema: Schema<CreateScheduledQueryResponse> =
  s.object<CreateScheduledQueryResponse>(
    {
      scheduledQueryArn: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateVariantCuirjmSchema)),
    },
    { additionalProperties: s.json() },
  );

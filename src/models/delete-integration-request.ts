import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteIntegrationRequest = {
  /**
   * The name of the integration to delete. To find the name of your integration, use
   * ListIntegrations.
   */
  integrationName: string;
  /**
   * Specify true to force the deletion of the integration even if vended logs dashboards currently
   * exist. The default is false.
   */
  force?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIntegrationRequestSchema: Schema<DeleteIntegrationRequest> =
  s.object<DeleteIntegrationRequest>(
    {
      integrationName: s.string(),
      force: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );

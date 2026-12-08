import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of integration. Integrations with OpenSearch Service have the type OPENSEARCH. */
export const IntegrationType = {
  Opensearch: "OPENSEARCH",
} as const;
export type IntegrationType = (typeof IntegrationType)[keyof typeof IntegrationType] | (string & {});

export const integrationTypeSchema: EnumSchema<IntegrationType> = s.enumOf<IntegrationType>(IntegrationType);

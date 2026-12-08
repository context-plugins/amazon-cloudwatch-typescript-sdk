import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { compositeSliComponentSchema, type CompositeSliComponent } from "./composite-sli-component.js";
import { selectionConfigSchema, type SelectionConfig } from "./selection-config.js";

export type CompositeSliConfig = {
  selectionConfig: SelectionConfig;
  /**
   * The list of operations included in this composite SLI. You must specify between 2 and 20
   * components. Each component is a CompositeSliComponent that identifies a single operation by its
   * OperationName.
   */
  components?: CompositeSliComponent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compositeSliConfigSchema: Schema<CompositeSliConfig> = s.object<CompositeSliConfig>(
  {
    selectionConfig: selectionConfigSchema,
    components: s.optional(s.array(s.lazy(() => compositeSliComponentSchema))),
    _keysMap: {
      selectionConfig: "SelectionConfig",
      components: "Components",
    },
  },
  { additionalProperties: s.json() },
);

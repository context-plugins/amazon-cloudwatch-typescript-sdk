import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { valueTypeSchema, type ValueType } from "./value-type.js";

export type DeliverySourceConfigurationSchema = {
  /** The name of the configuration. */
  keyName: string;
  /**
   * The data type of the configuration value. Valid values are string, boolean, int, double, and
   * long.
   */
  valueType: ValueType;
  /**
   * The default value of the configuration that is used when a value is not specified in a
   * PutDeliverySource request.
   */
  defaultValue: string;
  /** The list of allowed values for the configuration. Empty for free-form configuration. */
  supportedValues?: string[];
  /**
   * The minimum numeric value allowed for the configuration. This applies only when the valueType
   * is a numeric type.
   */
  minValue?: number;
  /**
   * The maximum numeric value allowed for the configuration. This applies only when the valueType
   * is a numeric type.
   */
  maxValue?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliverySourceConfigurationSchemaSchema: Schema<DeliverySourceConfigurationSchema> =
  s.object<DeliverySourceConfigurationSchema>(
    {
      keyName: s.string(),
      valueType: valueTypeSchema,
      defaultValue: s.string(),
      supportedValues: s.optional(s.array(s.string())),
      minValue: s.optional(s.float64()),
      maxValue: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );

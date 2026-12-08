import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Network = {
  /** The name of the internet service provider (ISP) or network (ASN). */
  asName: string;
  /** The Autonomous System Number (ASN) of the internet provider or network. */
  asNumber: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkSchema: Schema<Network> = s.object<Network>(
  {
    asName: s.string(),
    asNumber: s.int(),
    _keysMap: {
      asName: "ASName",
      asNumber: "ASNumber",
    },
  },
  { additionalProperties: s.json() },
);

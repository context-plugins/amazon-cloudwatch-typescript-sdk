import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkSchema, type Network } from "./network.js";

export type NetworkImpairment = {
  /** The networks that could be impacted by a network impairment event. */
  networks: Network[];
  /**
   * The combination of the Autonomous System Number (ASN) of the network and the name of the
   * network.
   */
  asPath: Network[];
  /** The type of network impairment. */
  networkEventType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkImpairmentSchema: Schema<NetworkImpairment> = s.object<NetworkImpairment>(
  {
    networks: s.array(s.lazy(() => networkSchema)),
    asPath: s.array(s.lazy(() => networkSchema)),
    networkEventType: s.string(),
    _keysMap: {
      networks: "Networks",
      asPath: "AsPath",
      networkEventType: "NetworkEventType",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClientLocation = {
  /** The name of the internet service provider (ISP) or network (ASN). */
  asName: string;
  /** The Autonomous System Number (ASN) of the network at an impacted location. */
  asNumber: number;
  /** The name of the country where the internet event is located. */
  country: string;
  /**
   * The subdivision location where the health event is located. The subdivision usually maps to
   * states in most countries (including the United States). For United Kingdom, it maps to a
   * country (England, Scotland, Wales) or province (Northern Ireland).
   */
  subdivision?: string;
  /**
   * The metro area where the health event is located. Metro indicates a metropolitan region in the
   * United States, such as the region around New York City. In non-US countries, this is a
   * second-level subdivision. For example, in the United Kingdom, it could be a county, a London
   * borough, a unitary authority, council area, and so on.
   */
  metro?: string;
  /** The name of the city where the internet event is located. */
  city: string;
  /** The latitude where the internet event is located. */
  latitude: number;
  /** The longitude where the internet event is located. */
  longitude: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientLocationSchema: Schema<ClientLocation> = s.object<ClientLocation>(
  {
    asName: s.string(),
    asNumber: s.int(),
    country: s.string(),
    subdivision: s.optional(s.string()),
    metro: s.optional(s.string()),
    city: s.string(),
    latitude: s.float64(),
    longitude: s.float64(),
    _keysMap: {
      asName: "ASName",
      asNumber: "ASNumber",
      country: "Country",
      subdivision: "Subdivision",
      metro: "Metro",
      city: "City",
      latitude: "Latitude",
      longitude: "Longitude",
    },
  },
  { additionalProperties: s.json() },
);

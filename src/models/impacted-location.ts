import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { internetHealthSchema, type InternetHealth } from "./internet-health.js";
import { networkImpairmentSchema, type NetworkImpairment } from "./network-impairment.js";

export type ImpactedLocation = {
  /** The name of the internet service provider (ISP) or network (ASN). */
  asName: string;
  /** The Autonomous System Number (ASN) of the network at an impacted location. */
  asNumber: number;
  /** The name of the country where the health event is located. */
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
  /** The name of the city where the health event is located. */
  city?: string;
  /** The latitude where the health event is located. */
  latitude?: number;
  /** The longitude where the health event is located. */
  longitude?: number;
  /**
   * The country code where the health event is located. The ISO 3166-2 codes for the country is
   * provided, when available.
   */
  countryCode?: string;
  /**
   * The subdivision code where the health event is located. The ISO 3166-2 codes for country
   * subdivisions is provided, when available.
   */
  subdivisionCode?: string;
  /** The service location where the health event is located. */
  serviceLocation?: string;
  /** The status of the health event at an impacted location. */
  status: string;
  causedBy?: NetworkImpairment;
  internetHealth?: InternetHealth;
  /** The IPv4 prefixes at the client location that was impacted by the health event. */
  ipv4Prefixes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const impactedLocationSchema: Schema<ImpactedLocation> = s.object<ImpactedLocation>(
  {
    asName: s.string(),
    asNumber: s.int(),
    country: s.string(),
    subdivision: s.optional(s.string()),
    metro: s.optional(s.string()),
    city: s.optional(s.string()),
    latitude: s.optional(s.float64()),
    longitude: s.optional(s.float64()),
    countryCode: s.optional(s.string()),
    subdivisionCode: s.optional(s.string()),
    serviceLocation: s.optional(s.string()),
    status: s.string(),
    causedBy: s.optional(s.lazy(() => networkImpairmentSchema)),
    internetHealth: s.optional(s.lazy(() => internetHealthSchema)),
    ipv4Prefixes: s.optional(s.array(s.string())),
    _keysMap: {
      asName: "ASName",
      asNumber: "ASNumber",
      country: "Country",
      subdivision: "Subdivision",
      metro: "Metro",
      city: "City",
      latitude: "Latitude",
      longitude: "Longitude",
      countryCode: "CountryCode",
      subdivisionCode: "SubdivisionCode",
      serviceLocation: "ServiceLocation",
      status: "Status",
      causedBy: "CausedBy",
      internetHealth: "InternetHealth",
      ipv4Prefixes: "Ipv4Prefixes",
    },
  },
  { additionalProperties: s.json() },
);

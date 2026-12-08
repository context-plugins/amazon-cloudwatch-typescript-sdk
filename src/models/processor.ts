import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addKeysSchema, type AddKeys } from "./add-keys.js";
import { copyValueSchema, type CopyValue } from "./copy-value.js";
import { csvSchema, type Csv } from "./csv.js";
import { dateTimeConverterSchema, type DateTimeConverter } from "./date-time-converter.js";
import { deleteKeysSchema, type DeleteKeys } from "./delete-keys.js";
import { grokSchema, type Grok } from "./grok.js";
import { listToMapSchema, type ListToMap } from "./list-to-map.js";
import { lowerCaseStringSchema, type LowerCaseString } from "./lower-case-string.js";
import { moveKeysSchema, type MoveKeys } from "./move-keys.js";
import { parseCloudfrontSchema, type ParseCloudfront } from "./parse-cloudfront.js";
import { parseJsonSchema, type ParseJson } from "./parse-json.js";
import { parseKeyValueSchema, type ParseKeyValue } from "./parse-key-value.js";
import { parsePostgresSchema, type ParsePostgres } from "./parse-postgres.js";
import { parseRoute53Schema, type ParseRoute53 } from "./parse-route53.js";
import { parseToOcsfSchema, type ParseToOcsf } from "./parse-to-ocsf.js";
import { parseVpcSchema, type ParseVpc } from "./parse-vpc.js";
import { parseWafSchema, type ParseWaf } from "./parse-waf.js";
import { renameKeysSchema, type RenameKeys } from "./rename-keys.js";
import { splitStringSchema, type SplitString } from "./split-string.js";
import { substituteStringSchema, type SubstituteString } from "./substitute-string.js";
import { trimStringSchema, type TrimString } from "./trim-string.js";
import { typeConverterSchema, type TypeConverter } from "./type-converter.js";
import { upperCaseStringSchema, type UpperCaseString } from "./upper-case-string.js";

export type Processor = {
  addKeys?: AddKeys;
  copyValue?: CopyValue;
  csv?: Csv;
  dateTimeConverter?: DateTimeConverter;
  deleteKeys?: DeleteKeys;
  grok?: Grok;
  listToMap?: ListToMap;
  lowerCaseString?: LowerCaseString;
  moveKeys?: MoveKeys;
  parseCloudfront?: ParseCloudfront;
  parseJson?: ParseJson;
  parseKeyValue?: ParseKeyValue;
  parseRoute53?: ParseRoute53;
  parseToOcsf?: ParseToOcsf;
  parsePostgres?: ParsePostgres;
  parseVpc?: ParseVpc;
  parseWaf?: ParseWaf;
  renameKeys?: RenameKeys;
  splitString?: SplitString;
  substituteString?: SubstituteString;
  trimString?: TrimString;
  typeConverter?: TypeConverter;
  upperCaseString?: UpperCaseString;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const processorSchema: Schema<Processor> = s.object<Processor>(
  {
    addKeys: s.optional(s.lazy(() => addKeysSchema)),
    copyValue: s.optional(s.lazy(() => copyValueSchema)),
    csv: s.optional(s.lazy(() => csvSchema)),
    dateTimeConverter: s.optional(s.lazy(() => dateTimeConverterSchema)),
    deleteKeys: s.optional(s.lazy(() => deleteKeysSchema)),
    grok: s.optional(s.lazy(() => grokSchema)),
    listToMap: s.optional(s.lazy(() => listToMapSchema)),
    lowerCaseString: s.optional(s.lazy(() => lowerCaseStringSchema)),
    moveKeys: s.optional(s.lazy(() => moveKeysSchema)),
    parseCloudfront: s.optional(s.lazy(() => parseCloudfrontSchema)),
    parseJson: s.optional(s.lazy(() => parseJsonSchema)),
    parseKeyValue: s.optional(s.lazy(() => parseKeyValueSchema)),
    parseRoute53: s.optional(s.lazy(() => parseRoute53Schema)),
    parseToOcsf: s.optional(s.lazy(() => parseToOcsfSchema)),
    parsePostgres: s.optional(s.lazy(() => parsePostgresSchema)),
    parseVpc: s.optional(s.lazy(() => parseVpcSchema)),
    parseWaf: s.optional(s.lazy(() => parseWafSchema)),
    renameKeys: s.optional(s.lazy(() => renameKeysSchema)),
    splitString: s.optional(s.lazy(() => splitStringSchema)),
    substituteString: s.optional(s.lazy(() => substituteStringSchema)),
    trimString: s.optional(s.lazy(() => trimStringSchema)),
    typeConverter: s.optional(s.lazy(() => typeConverterSchema)),
    upperCaseString: s.optional(s.lazy(() => upperCaseStringSchema)),
    _keysMap: {
      parseJson: "parseJSON",
      parseToOcsf: "parseToOCSF",
      parseVpc: "parseVPC",
      parseWaf: "parseWAF",
    },
  },
  { additionalProperties: s.json() },
);

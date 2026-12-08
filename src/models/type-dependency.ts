import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of dependency. Valid value is LambdaLayer. */
export const TypeDependency = {
  LambdaLayer: "LambdaLayer",
} as const;
export type TypeDependency = (typeof TypeDependency)[keyof typeof TypeDependency] | (string & {});

export const typeDependencySchema: EnumSchema<TypeDependency> = s.enumOf<TypeDependency>(TypeDependency);

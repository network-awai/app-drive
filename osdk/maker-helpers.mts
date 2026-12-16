// Shared @osdk/maker helpers for the user ontology (ontology.mts) and the
// repository-management ontology (repo-meta.mts). Pure functions only: no
// importOntologyEntity side effects live here, so each maker input decides
// what it imports.
import {
  type InterfaceType,
  type ObjectType,
  defineCreateObjectAction,
  defineDeleteObjectAction,
  defineLink,
  defineModifyObjectAction,
} from "@osdk/maker";

export const str = () => ({ type: "string" as const });
export const int = () => ({ type: "integer" as const });
export const long = () => ({ type: "long" as const });
export const dbl = () => ({ type: "double" as const });
export const bool = () => ({ type: "boolean" as const });
export const ts = () => ({ type: "timestamp" as const });

export const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

type ParamType = "string" | "integer" | "long" | "double" | "boolean" | "timestamp";
const param = (customParameterType: ParamType, required: boolean) => ({ customParameterType, required });

export const reqStr = () => param("string", true);
export const optStr = () => param("string", false);
export const reqInt = () => param("integer", true);
export const reqLong = () => param("long", true);
export const optLong = () => param("long", false);
export const reqDbl = () => param("double", true);
export const reqBool = () => param("boolean", true);
export const reqTs = () => param("timestamp", true);
export const optTs = () => param("timestamp", false);
export const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});
export const optChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: false,
  allowedValues: oneOf(values),
});

/** Whatever defineObject / importAppObject returns. */
export type AnyObjectType = Parameters<typeof defineCreateObjectAction>[0]["objectType"];

type ParamConfig = Record<string, ReturnType<typeof reqStr> | ReturnType<typeof reqChoice>>;

function excludedExcept(objectType: AnyObjectType, keep: readonly string[]): string[] {
  const properties = (objectType as { properties?: Record<string, unknown> }).properties ?? {};
  return Object.keys(properties).filter((key) => !keep.includes(key));
}

interface ActionSpec {
  readonly apiName: string;
  readonly displayName: string;
  readonly description: string;
  readonly parameters: ParamConfig;
}

/** Create action: only the configured parameters are exposed; the rest stay unset. */
export function createAction(objectType: AnyObjectType, spec: ActionSpec) {
  return defineCreateObjectAction({
    objectType,
    apiName: spec.apiName,
    displayName: spec.displayName,
    description: spec.description,
    status: "active",
    excludedProperties: excludedExcept(objectType, Object.keys(spec.parameters)),
    parameterConfiguration: spec.parameters,
  });
}

/** Modify action: the object reference is implicit; only the configured properties change. */
export function modifyAction(objectType: AnyObjectType, spec: ActionSpec) {
  return defineModifyObjectAction({
    objectType,
    apiName: spec.apiName,
    displayName: spec.displayName,
    description: spec.description,
    status: "active",
    excludedProperties: excludedExcept(objectType, Object.keys(spec.parameters)),
    parameterConfiguration: spec.parameters,
  });
}

export function deleteAction(objectType: AnyObjectType, spec: Omit<ActionSpec, "parameters">) {
  return defineDeleteObjectAction({
    objectType,
    apiName: spec.apiName,
    displayName: spec.displayName,
    description: spec.description,
    status: "active",
  });
}

/** One-to-many link: `many` holds `foreignKey`, which points at `one`'s primary key. */
export function fkLink(spec: {
  readonly apiName: string;
  readonly one: AnyObjectType;
  readonly oneSideName: string;
  readonly many: AnyObjectType;
  readonly manySideName: string;
  readonly foreignKey: string;
}) {
  const meta = (apiName: string) => ({ apiName, displayName: apiName, pluralDisplayName: apiName, visibility: "NORMAL" as const });
  return defineLink({
    apiName: spec.apiName,
    // `one.metadata` names the link on the parent (to its children);
    // `toMany.metadata` names it on each child (to the single parent).
    one: { object: spec.one as ObjectType, metadata: meta(spec.oneSideName) },
    toMany: { object: spec.many as ObjectType, metadata: meta(spec.manySideName) },
    manyForeignKeyProperty: spec.foreignKey,
  });
}

export type { InterfaceType, ObjectType };

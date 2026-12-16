// Governance-core imports for the user ontology (side effects: importOntologyEntity).
// Canonical types come from com-junkawasaki/west-manifest governance-core and
// itonami oac-keisan-shushu; nothing here is duplicated locally.
import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

export const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

/** The four gov.DomainGovernedArtifact properties every user object carries. */
export const governedProperties = () => ({
  validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
  executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
  egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
  governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
});

/**
 * Reference another app's object type by api name (no copied definition).
 * Only the primary key and title are declared so links can resolve; the owning
 * app's ontology stays the single source of the full type.
 */
export function importAppObject(spec: {
  readonly apiName: string;
  readonly displayName: string;
  readonly pluralDisplayName: string;
  readonly primaryKey: string;
}): ObjectType {
  const entity = {
    __type: OntologyEntityTypeEnum.OBJECT_TYPE,
    apiName: spec.apiName,
    displayName: spec.displayName,
    pluralDisplayName: spec.pluralDisplayName,
    primaryKeyPropertyApiName: spec.primaryKey,
    titlePropertyApiName: spec.primaryKey,
    properties: [{ apiName: spec.primaryKey, type: "string", displayName: spec.primaryKey }],
  } as const;
  importOntologyEntity(entity as unknown as Parameters<typeof importOntologyEntity>[0]);
  return entity as unknown as ObjectType;
}

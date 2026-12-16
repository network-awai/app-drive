import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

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

const interfaceMapping = [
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

export const objEncryptedFileRecord = defineObject({
  apiName: "EncryptedFileRecord",
  displayName: "Encrypted File Record",
  pluralDisplayName: "Encrypted File Records",
  description: "A sealed encrypted file artifact managed within the Awai Drive WNFS store, bound to a specific device host and trust receipt.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fileName: str(),
    fileSizeBytes: int(),
    sealTimestamp: ts(),
    isRevoked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeviceHost = defineObject({
  apiName: "DeviceHost",
  displayName: "Device Host",
  pluralDisplayName: "Device Hosts",
  description: "A registered device endpoint capable of hosting encrypted file delivery, identified by platform and hardware attestation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deviceName: str(),
    platformType: str(),
    registrationTimestamp: ts(),
    isOnline: bool(),
    attestationScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrustReceipt = defineObject({
  apiName: "TrustReceipt",
  displayName: "Trust Receipt",
  pluralDisplayName: "Trust Receipts",
  description: "A cryptographic receipt verifying that a device host has been validated and authorized to receive or deliver encrypted files.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    receiptDigest: str(),
    issuedTimestamp: ts(),
    expiryTimestamp: ts(),
    isVerified: bool(),
    trustLevel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSyncSnapshot = defineObject({
  apiName: "SyncSnapshot",
  displayName: "Sync Snapshot",
  pluralDisplayName: "Sync Snapshots",
  description: "A point-in-time capture of the WNFS file tree state used for delta synchronization across device hosts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotDigest: str(),
    capturedTimestamp: ts(),
    fileCount: int(),
    totalSizeBytes: int(),
    isComplete: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryPipeline = defineObject({
  apiName: "DeliveryPipeline",
  displayName: "Delivery Pipeline",
  pluralDisplayName: "Delivery Pipelines",
  description: "An orchestration record tracking the end-to-end delivery of an encrypted file from source to destination device host.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineStatus: str(),
    initiatedTimestamp: ts(),
    completedTimestamp: ts(),
    retryCount: int(),
    isEgressPermitted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBotProfile = defineObject({
  apiName: "BotProfile",
  displayName: "Bot Profile",
  pluralDisplayName: "Bot Profiles",
  description: "An autonomous agent profile that can initiate drive operations, manage sync snapshots, and enforce trust policies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    botName: str(),
    soulDigest: str(),
    activationTimestamp: ts(),
    isActive: bool(),
    cronIntervalSeconds: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeviceHostsEncryptedFile = defineLink({
  apiName: "deviceHostsEncryptedFile",
  one: {
    object: objDeviceHost,
    metadata: {
      apiName: "encryptedFileRecords",
      displayName: "encryptedFileRecords",
      pluralDisplayName: "encryptedFileRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEncryptedFileRecord,
    metadata: {
      apiName: "deviceHosts",
      displayName: "deviceHosts",
      pluralDisplayName: "deviceHosts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTrustReceiptVerifiesDeviceHost = defineLink({
  apiName: "trustReceiptVerifiesDeviceHost",
  one: {
    object: objTrustReceipt,
    metadata: {
      apiName: "deviceHosts",
      displayName: "deviceHosts",
      pluralDisplayName: "deviceHosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceHost,
    metadata: {
      apiName: "trustReceipts",
      displayName: "trustReceipts",
      pluralDisplayName: "trustReceipts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeliveryPipelineTargetsEncryptedFile = defineLink({
  apiName: "deliveryPipelineTargetsEncryptedFile",
  one: {
    object: objDeliveryPipeline,
    metadata: {
      apiName: "encryptedFileRecords",
      displayName: "encryptedFileRecords",
      pluralDisplayName: "encryptedFileRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEncryptedFileRecord,
    metadata: {
      apiName: "deliveryPipelines",
      displayName: "deliveryPipelines",
      pluralDisplayName: "deliveryPipelines",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSyncSnapshotContainsEncryptedFile = defineLink({
  apiName: "syncSnapshotContainsEncryptedFile",
  one: {
    object: objSyncSnapshot,
    metadata: {
      apiName: "encryptedFileRecords",
      displayName: "encryptedFileRecords",
      pluralDisplayName: "encryptedFileRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEncryptedFileRecord,
    metadata: {
      apiName: "syncSnapshots",
      displayName: "syncSnapshots",
      pluralDisplayName: "syncSnapshots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBotProfileManagesDeliveryPipeline = defineLink({
  apiName: "botProfileManagesDeliveryPipeline",
  one: {
    object: objBotProfile,
    metadata: {
      apiName: "deliveryPipelines",
      displayName: "deliveryPipelines",
      pluralDisplayName: "deliveryPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryPipeline,
    metadata: {
      apiName: "botProfiles",
      displayName: "botProfiles",
      pluralDisplayName: "botProfiles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "awaiDriveEncryptedFileDeliveryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "awaiDriveEncryptedFileDeliveryGovernedRecords",
      displayName: "awaiDriveEncryptedFileDeliveryGovernedRecords",
      pluralDisplayName: "awaiDriveEncryptedFileDeliveryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEncryptedFileRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "awaiDriveEncryptedFileDeliveryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "awaiDriveEncryptedFileDeliveryDomainItems",
      displayName: "awaiDriveEncryptedFileDeliveryDomainItems",
      pluralDisplayName: "awaiDriveEncryptedFileDeliveryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEncryptedFileRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSealEncryptedFile = defineCreateObjectAction({
  objectType: objEncryptedFileRecord,
  apiName: "seal-encrypted-file",
  displayName: "Seal Encrypted File",
  description: "Seal a plaintext file into an encrypted artifact with a validation digest and mark it as non-revoked.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fileName: reqStr(),
    fileSizeBytes: reqInt(),
    sealTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeEncryptedFile = defineCreateObjectAction({
  objectType: objEncryptedFileRecord,
  apiName: "revoke-encrypted-file",
  displayName: "Revoke Encrypted File",
  description: "Cryptographically revoke an encrypted file record, preventing further delivery or access.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fileName: reqStr(),
    fileSizeBytes: reqInt(),
    sealTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDeviceHost = defineCreateObjectAction({
  objectType: objDeviceHost,
  apiName: "register-device-host",
  displayName: "Register Device Host",
  description: "Register a new device endpoint with hardware attestation and mark it as online.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deviceName: reqStr(),
    platformType: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyTrustReceipt = defineCreateObjectAction({
  objectType: objTrustReceipt,
  apiName: "verify-trust-receipt",
  displayName: "Verify Trust Receipt",
  description: "Cryptographically verify a trust receipt and confirm its validity against the issuing device host.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    receiptDigest: reqStr(),
    issuedTimestamp: reqTs(),
    expiryTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureSyncSnapshot = defineCreateObjectAction({
  objectType: objSyncSnapshot,
  apiName: "capture-sync-snapshot",
  displayName: "Capture Sync Snapshot",
  description: "Capture a point-in-time WNFS tree snapshot for delta synchronization across device hosts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotDigest: reqStr(),
    capturedTimestamp: reqTs(),
    fileCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateDelivery = defineCreateObjectAction({
  objectType: objDeliveryPipeline,
  apiName: "initiate-delivery",
  displayName: "Initiate Delivery",
  description: "Start a new delivery pipeline to transmit an encrypted file to a target device host.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineStatus: reqStr(),
    initiatedTimestamp: reqTs(),
    completedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

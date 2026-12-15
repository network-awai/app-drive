import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-drive under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEncryptedFileRecord = defineObject({
  apiName: "EncryptedFileRecord",
  displayName: "Encrypted File Record",
  pluralDisplayName: "Encrypted File Records",
  description: "A single encrypted file stored in the WNFS (Web Native File System) tree, representing a user-owned artifact with cryptographic sealing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fileName: str(),
    contentHash: str(),
    fileSizeBytes: int(),
    sealAlgorithm: str(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeviceHost = defineObject({
  apiName: "DeviceHost",
  displayName: "Device Host",
  pluralDisplayName: "Device Hosts",
  description: "A registered device (desktop, mobile, or browser) that participates in the Awai Drive sync and delivery network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deviceName: str(),
    platform: str(),
    appVersion: str(),
    lastSyncedAt: ts(),
    isOnline: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryPipeline = defineObject({
  apiName: "DeliveryPipeline",
  displayName: "Delivery Pipeline",
  pluralDisplayName: "Delivery Pipelines",
  description: "A configured pipeline responsible for delivering encrypted file payloads to target devices via browser or local IPC.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineMode: str(),
    targetDeviceId: str(),
    deliveryStatus: str(),
    retryCount: int(),
    initiatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrustReceipt = defineObject({
  apiName: "TrustReceipt",
  displayName: "Trust Receipt",
  pluralDisplayName: "Trust Receipts",
  description: "A cryptographically signed receipt attesting to the integrity and provenance of a sync or delivery operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    receiptHash: str(),
    signatureAlgorithm: str(),
    issuerDeviceId: str(),
    issuedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSyncSnapshot = defineObject({
  apiName: "SyncSnapshot",
  displayName: "Sync Snapshot",
  pluralDisplayName: "Sync Snapshots",
  description: "A point-in-time snapshot of the WNFS tree state used for incremental or full synchronization between devices.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotHash: str(),
    fileCount: int(),
    totalSizeBytes: int(),
    sourceDeviceId: str(),
    capturedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBotProfile = defineObject({
  apiName: "BotProfile",
  displayName: "Bot Profile",
  pluralDisplayName: "Bot Profiles",
  description: "An automated agent profile (e.g., awai-drive bot) that performs scheduled readback checks, cron jobs, and qualification tasks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    botName: str(),
    soulDescription: str(),
    cronSchedule: str(),
    isActive: bool(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsEncryptedFile = defineLink({
  apiName: "containsEncryptedFile",
  one: {
    object: objSyncSnapshot,
    metadata: {
      apiName: "snapshotFiles",
      displayName: "snapshotFiles",
      pluralDisplayName: "snapshotFiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEncryptedFileRecord,
    metadata: {
      apiName: "containingSnapshot",
      displayName: "containingSnapshot",
      pluralDisplayName: "containingSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeliversToDevice = defineLink({
  apiName: "deliversToDevice",
  one: {
    object: objDeliveryPipeline,
    metadata: {
      apiName: "deviceDeliveries",
      displayName: "deviceDeliveries",
      pluralDisplayName: "deviceDeliveries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceHost,
    metadata: {
      apiName: "deliveryPipelines",
      displayName: "deliveryPipelines",
      pluralDisplayName: "deliveryPipelines",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIssuedByDevice = defineLink({
  apiName: "issuedByDevice",
  one: {
    object: objTrustReceipt,
    metadata: {
      apiName: "deviceReceipts",
      displayName: "deviceReceipts",
      pluralDisplayName: "deviceReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceHost,
    metadata: {
      apiName: "issuingDevice",
      displayName: "issuingDevice",
      pluralDisplayName: "issuingDevice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducedBySnapshot = defineLink({
  apiName: "producedBySnapshot",
  one: {
    object: objTrustReceipt,
    metadata: {
      apiName: "snapshotReceipts",
      displayName: "snapshotReceipts",
      pluralDisplayName: "snapshotReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSyncSnapshot,
    metadata: {
      apiName: "producingSnapshot",
      displayName: "producingSnapshot",
      pluralDisplayName: "producingSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMonitorsBotProfile = defineLink({
  apiName: "monitorsBotProfile",
  one: {
    object: objDeviceHost,
    metadata: {
      apiName: "hostBotProfiles",
      displayName: "hostBotProfiles",
      pluralDisplayName: "hostBotProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBotProfile,
    metadata: {
      apiName: "monitoredByHost",
      displayName: "monitoredByHost",
      pluralDisplayName: "monitoredByHost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSealEncryptedFile = defineCreateObjectAction({
  objectType: objEncryptedFileRecord,
  apiName: "seal-encrypted-file",
  displayName: "Seal Encrypted File",
  description: "Apply cryptographic sealing to a file record using passkey or device-bound key material, producing a sealed EncryptedFileRecord.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fileName: reqStr(),
    contentHash: reqStr(),
    fileSizeBytes: reqInt(),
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
  description: "Create and start a new delivery pipeline to push an encrypted file payload to a target device host.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineMode: reqStr(),
    targetDeviceId: reqStr(),
    deliveryStatus: reqStr(),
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
  description: "Generate a point-in-time snapshot of the current WNFS tree state for incremental synchronization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotHash: reqStr(),
    fileCount: reqInt(),
    totalSizeBytes: reqInt(),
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
  description: "Validate the cryptographic signature of a trust receipt against the issuer device's public key and receipt-trust configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    receiptHash: reqStr(),
    signatureAlgorithm: reqStr(),
    issuerDeviceId: reqStr(),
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
  description: "Cryptographically revoke access to an encrypted file, preventing further decryption by any device.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fileName: reqStr(),
    contentHash: reqStr(),
    fileSizeBytes: reqInt(),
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
  description: "Register a new device into the Awai Drive sync network with platform-specific capability attestation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deviceName: reqStr(),
    platform: reqStr(),
    appVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

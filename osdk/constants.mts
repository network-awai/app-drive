export const REPO_FULL_NAME = "network-awai/app-hozon" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-hozon-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.awaidriveencryptedfiledelivery" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppHozon" as const;
export const ONTOLOGY_DISPLAY_NAME = "Awai Drive Encrypted File Delivery Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for encrypted file lifecycle management, device trust, and delivery pipelines in the Awai Drive distributed file system." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "awaiDriveEncryptedFileDeliveryToRepositoryAnchor",
    "fromObject": "EncryptedFileRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "awaiDriveEncryptedFileDeliveryToCanonicalParent",
    "fromObject": "EncryptedFileRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 30 as const;
export const SDK_PACKAGE_NAME = "@itonami/awai-drive-encrypted-file-delivery-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EncryptedFileRecord": "entityId",
  "DeviceHost": "entityId",
  "TrustReceipt": "entityId",
  "SyncSnapshot": "entityId",
  "DeliveryPipeline": "entityId",
  "BotProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "seal-encrypted-file": {
    "objectType": "EncryptedFileRecord",
    "primaryKey": "entityId"
  },
  "revoke-encrypted-file": {
    "objectType": "EncryptedFileRecord",
    "primaryKey": "entityId"
  },
  "register-device-host": {
    "objectType": "DeviceHost",
    "primaryKey": "entityId"
  },
  "verify-trust-receipt": {
    "objectType": "TrustReceipt",
    "primaryKey": "entityId"
  },
  "capture-sync-snapshot": {
    "objectType": "SyncSnapshot",
    "primaryKey": "entityId"
  },
  "initiate-delivery": {
    "objectType": "DeliveryPipeline",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

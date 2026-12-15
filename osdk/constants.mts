export const REPO_FULL_NAME = "network-awai/app-drive" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-drive-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.awaidriveontology" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppDrive" as const;
export const ONTOLOGY_DISPLAY_NAME = "Awai Drive Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Awai Drive encrypted file-sync system covering WNFS storage, device hosts, delivery pipelines, and trust receipts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/awai-drive-ontology-osdk/1" as const;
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
  "DeliveryPipeline": "entityId",
  "TrustReceipt": "entityId",
  "SyncSnapshot": "entityId",
  "BotProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "seal-encrypted-file": {
    "objectType": "EncryptedFileRecord",
    "primaryKey": "entityId"
  },
  "initiate-delivery": {
    "objectType": "DeliveryPipeline",
    "primaryKey": "entityId"
  },
  "capture-sync-snapshot": {
    "objectType": "SyncSnapshot",
    "primaryKey": "entityId"
  },
  "verify-trust-receipt": {
    "objectType": "TrustReceipt",
    "primaryKey": "entityId"
  },
  "revoke-encrypted-file": {
    "objectType": "EncryptedFileRecord",
    "primaryKey": "entityId"
  },
  "register-device-host": {
    "objectType": "DeviceHost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

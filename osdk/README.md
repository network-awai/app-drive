<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-hozon — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-hozon-v1`
- **Display Name**: Awai Drive Encrypted File Delivery Ontology
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `awaiDriveEncryptedFileDeliveryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `awaiDriveEncryptedFileDeliveryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 30 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `EncryptedFileRecord` (PK: `entityId`) — A sealed encrypted file artifact managed within the Awai Drive WNFS store, bound to a specific device host and trust receipt.
- `DeviceHost` (PK: `entityId`) — A registered device endpoint capable of hosting encrypted file delivery, identified by platform and hardware attestation.
- `TrustReceipt` (PK: `entityId`) — A cryptographic receipt verifying that a device host has been validated and authorized to receive or deliver encrypted files.
- `SyncSnapshot` (PK: `entityId`) — A point-in-time capture of the WNFS file tree state used for delta synchronization across device hosts.
- `DeliveryPipeline` (PK: `entityId`) — An orchestration record tracking the end-to-end delivery of an encrypted file from source to destination device host.
- `BotProfile` (PK: `entityId`) — An autonomous agent profile that can initiate drive operations, manage sync snapshots, and enforce trust policies.

# network-awai/app-hozon — Palantir OSDK & Kotoba OaC

User ontology for Awai Drive, the counterpart of Google Drive. It describes
user data only; repository-management types live in a separate namespace.
Other apps link to `File` as `hozon.File` (PK `fileId`).

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-hozon-v1`
- **Shape**: public Palantir OSDK (`@osdk/maker` object, link and action types; `QueryTypeV2` Functions emitted as `$Queries` by `@osdk/generator`)
- **Canonical interface**: `gov.DomainGovernedArtifact` (imported, not duplicated)

## Object types (user data)

| Object type | Primary key | What it is |
|---|---|---|
| `File` | `fileId` | File with owner, folder, current revision, sealed record, star and trash state |
| `Folder` | `folderId` | Folder in My Drive or a shared space |
| `SharedSpace` | `sharedSpaceId` | Shared drive counterpart |
| `Permission` | `permissionId` | Access for a `renrakusaki.Person` or anyone with the link (consent-gated) |
| `Revision` | `revisionId` | Saved version of a file |
| `Comment` | `commentId` | Comment on a file, open or resolved |
| `EncryptedFileRecord` | `encryptedRecordId` | Sealed ciphertext in the WNFS store |
| `DeviceHost` | `deviceHostId` | One of the user's devices |
| `SyncSnapshot` | `snapshotId` | Point-in-time file tree of a device |

## Actions

28 create, modify and delete actions with validation rules in `constants.mts`
and guards in `domain.mts`: upload, rename, move, star, open, trash, restore,
delete forever; folders; shared spaces; share file / folder, add shared space
member, change role, unshare; upload revision (becomes current), restore
revision; add / resolve / delete comment; seal / revoke encrypted record;
devices and sync snapshots.

Sharing is an external transmission (KOTOBA-164, `consent.mts`): a share
with a named person and no personal data needs a `confirm` receipt; a link
share, or one whose `containsPersonalData` is true or missing, needs an
`owner` receipt, and an agent can never stand in for the user.

## Functions

`filesInFolder`, `subfolders`, `sharedWithMe`, `recentFiles`, `starredFiles`,
`trashedFiles`, `searchFiles` (name and MIME type), `fileRevisions`,
`openComments`.

## Links to other apps

`File.owner`, `Folder.owner`, `Permission.grantee`, `Revision.author` and
`Comment.author` -> `renrakusaki.Person` (PK `personId`), by api name only.

## Repository-management ontology

`repo-meta.mts` -> `repo-meta.ontology.json` (namespace `repometa`):
`TrustReceipt`, `DeliveryPipeline`, `BotProfile`.

## Commands

```bash
pnpm install --frozen-lockfile
pnpm run generate-sdk
pnpm run check
```

All fixtures are synthetic.

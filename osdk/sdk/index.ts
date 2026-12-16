export {
  addComment,
  addSharedSpaceMember,
  captureSyncSnapshot,
  changePermissionRole,
  createFolder,
  createSharedSpace,
  deleteComment,
  deleteFile,
  moveFile,
  registerDeviceHost,
  renameFile,
  renameFolder,
  resolveComment,
  restoreFile,
  restoreFolder,
  restoreRevision,
  revokeEncryptedFile,
  sealEncryptedFile,
  setDeviceOnline,
  shareFile,
  shareFolder,
  starFile,
  trashFile,
  trashFolder,
  unshare,
  uploadFile,
  uploadRevision,
  viewFile,
} from './ontology/actions.js';
export * as $Actions from './ontology/actions.js';
export {} from './ontology/agents.js';
export * as $Agents from './ontology/agents.js';
export { DomainGovernedArtifact } from './ontology/interfaces.js';
export * as $Interfaces from './ontology/interfaces.js';
export {
  Comment,
  DeviceHost,
  EncryptedFileRecord,
  File,
  Folder,
  RepositoryAnchor,
  SekaiShushuDomain,
  Permission,
  Person,
  Revision,
  SharedSpace,
  SyncSnapshot,
} from './ontology/objects.js';
export * as $Objects from './ontology/objects.js';
export {
  fileRevisions,
  filesInFolder,
  openComments,
  recentFiles,
  searchFiles,
  sharedWithMe,
  starredFiles,
  subfolders,
  trashedFiles,
} from './ontology/queries.js';
export * as $Queries from './ontology/queries.js';
export { $osdkMetadata } from './OntologyMetadata.js';
export { $branch, $ontologyRid } from './OntologyMetadata.js';

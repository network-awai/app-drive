import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Folder } from './Folder.js';
import type { SharedSpace } from './SharedSpace.js';
import type { Person } from './Person.js';
import type { Permission } from './Permission.js';
import type { Revision } from './Revision.js';
import type { Comment } from './Comment.js';
import type { EncryptedFileRecord } from './EncryptedFileRecord.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace File {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'contentSha256'
    | 'createdAt'
    | 'currentRevisionId'
    | 'egressPermitted'
    | 'encryptedRecordId'
    | 'executionMode'
    | 'fileId'
    | 'fileName'
    | 'folderId'
    | 'governanceStatus'
    | 'isStarred'
    | 'lastViewedAt'
    | 'lifecycleState'
    | 'mimeType'
    | 'modifiedAt'
    | 'ownerPersonId'
    | 'repositoryAnchorId'
    | 'sharedSpaceId'
    | 'sizeBytes'
    | 'trashedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly comments: Comment.ObjectSet;
    readonly currentRevision: $SingleLinkAccessor<Revision>;
    readonly encryptedRecord: $SingleLinkAccessor<EncryptedFileRecord>;
    readonly folder: $SingleLinkAccessor<Folder>;
    readonly owner: $SingleLinkAccessor<Person>;
    readonly permissions: Permission.ObjectSet;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
    readonly revisions: Revision.ObjectSet;
    readonly sharedSpace: $SingleLinkAccessor<SharedSpace>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContentSha256'
     */
    readonly contentSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentRevisionId'
     */
    readonly currentRevisionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EncryptedRecordId'
     */
    readonly encryptedRecordId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FileId'
     */
    readonly fileId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FileName'
     */
    readonly fileName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FolderId'
     */
    readonly folderId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsStarred'
     */
    readonly isStarred: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastViewedAt'
     */
    readonly lastViewedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LifecycleState'
     */
    readonly lifecycleState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MimeType'
     */
    readonly mimeType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModifiedAt'
     */
    readonly modifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OwnerPersonId'
     */
    readonly ownerPersonId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SharedSpaceId'
     */
    readonly sharedSpaceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SizeBytes'
     */
    readonly sizeBytes: $PropType['long'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrashedAt'
     */
    readonly trashedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<File, File.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof File.Props = keyof File.Props,
  > = $Osdk.Instance<File, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof File.Props = keyof File.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface File extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'File';
  primaryKeyApiName: 'fileId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: File.ObjectSet;
    props: File.Props;
    linksType: File.Links;
    strictProps: File.StrictProps;
    requiredProps: 'fileId';
    apiName: 'File';
    description: 'A file in Awai Drive. Its bytes are sealed in an EncryptedFileRecord; the current revision, owner, folder and trash state live here. Other apps link to it as hozon.File.';
    displayName: 'File';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      comments: $ObjectMetadata.Link<Comment, true>;
      currentRevision: $ObjectMetadata.Link<Revision, false>;
      encryptedRecord: $ObjectMetadata.Link<EncryptedFileRecord, false>;
      folder: $ObjectMetadata.Link<Folder, false>;
      owner: $ObjectMetadata.Link<Person, false>;
      permissions: $ObjectMetadata.Link<Permission, true>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
      revisions: $ObjectMetadata.Link<Revision, true>;
      sharedSpace: $ObjectMetadata.Link<SharedSpace, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'fileId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContentSha256'
       */
      contentSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentRevisionId'
       */
      currentRevisionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EncryptedRecordId'
       */
      encryptedRecordId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FileId'
       */
      fileId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FileName'
       */
      fileName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FolderId'
       */
      folderId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsStarred'
       */
      isStarred: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastViewedAt'
       */
      lastViewedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LifecycleState'
       */
      lifecycleState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MimeType'
       */
      mimeType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModifiedAt'
       */
      modifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnerPersonId'
       */
      ownerPersonId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SharedSpaceId'
       */
      sharedSpaceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SizeBytes'
       */
      sizeBytes: $PropertyDef<'long', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrashedAt'
       */
      trashedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.File';
    status: 'ACTIVE';
    titleProperty: 'fileName';
    type: 'object';
    visibility: undefined;
  };
}

export const File = {
  type: 'object',
  apiName: 'File',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'fileId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.File',
  },
} satisfies File & { internalDoNotUseMetadata: { rid: string } } as File;

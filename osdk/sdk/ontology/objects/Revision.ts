import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { File } from './File.js';
import type { Person } from './Person.js';
import type { Comment } from './Comment.js';
import type { EncryptedFileRecord } from './EncryptedFileRecord.js';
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

export namespace Revision {
  export type PropertyKeys =
    | 'authorPersonId'
    | 'contentSha256'
    | 'createdAt'
    | 'egressPermitted'
    | 'encryptedRecordId'
    | 'executionMode'
    | 'fileId'
    | 'governanceStatus'
    | 'keepForever'
    | 'revisionId'
    | 'revisionNumber'
    | 'savedAt'
    | 'sizeBytes'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly author: $SingleLinkAccessor<Person>;
    readonly comments: Comment.ObjectSet;
    readonly currentOfFiles: File.ObjectSet;
    readonly encryptedRecord: $SingleLinkAccessor<EncryptedFileRecord>;
    readonly file: $SingleLinkAccessor<File>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuthorPersonId'
     */
    readonly authorPersonId: $PropType['string'] | undefined;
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
    readonly fileId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KeepForever'
     */
    readonly keepForever: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevisionId'
     */
    readonly revisionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RevisionNumber'
     */
    readonly revisionNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SavedAt'
     */
    readonly savedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SizeBytes'
     */
    readonly sizeBytes: $PropType['long'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Revision, Revision.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Revision.Props = keyof Revision.Props,
  > = $Osdk.Instance<Revision, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Revision.Props = keyof Revision.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Revision extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Revision';
  primaryKeyApiName: 'revisionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Revision.ObjectSet;
    props: Revision.Props;
    linksType: Revision.Links;
    strictProps: Revision.StrictProps;
    requiredProps: 'revisionId';
    apiName: 'Revision';
    description: "A saved version of a file's content.";
    displayName: 'Revision';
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
      author: $ObjectMetadata.Link<Person, false>;
      comments: $ObjectMetadata.Link<Comment, true>;
      currentOfFiles: $ObjectMetadata.Link<File, true>;
      encryptedRecord: $ObjectMetadata.Link<EncryptedFileRecord, false>;
      file: $ObjectMetadata.Link<File, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'revisionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuthorPersonId'
       */
      authorPersonId: $PropertyDef<'string', 'nullable', 'single'>;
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
      fileId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KeepForever'
       */
      keepForever: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevisionId'
       */
      revisionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevisionNumber'
       */
      revisionNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SavedAt'
       */
      savedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SizeBytes'
       */
      sizeBytes: $PropertyDef<'long', 'nullable', 'single'>;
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
    rid: 'ri.Revision';
    status: 'ACTIVE';
    titleProperty: 'revisionId';
    type: 'object';
    visibility: undefined;
  };
}

export const Revision = {
  type: 'object',
  apiName: 'Revision',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'revisionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Revision',
  },
} satisfies Revision & { internalDoNotUseMetadata: { rid: string } } as Revision;

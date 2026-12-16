import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { File } from './File.js';
import type { Revision } from './Revision.js';
import type { DeviceHost } from './DeviceHost.js';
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

export namespace EncryptedFileRecord {
  export type PropertyKeys =
    | 'ciphertextSha256'
    | 'ciphertextSizeBytes'
    | 'createdAt'
    | 'deviceHostId'
    | 'egressPermitted'
    | 'encryptedRecordId'
    | 'executionMode'
    | 'governanceStatus'
    | 'revokedAt'
    | 'sealedAt'
    | 'sealState'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly deviceHost: $SingleLinkAccessor<DeviceHost>;
    readonly files: File.ObjectSet;
    readonly revisions: Revision.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CiphertextSha256'
     */
    readonly ciphertextSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CiphertextSizeBytes'
     */
    readonly ciphertextSizeBytes: $PropType['long'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeviceHostId'
     */
    readonly deviceHostId: $PropType['string'] | undefined;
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
    readonly encryptedRecordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevokedAt'
     */
    readonly revokedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SealedAt'
     */
    readonly sealedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SealState'
     */
    readonly sealState: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EncryptedFileRecord, EncryptedFileRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EncryptedFileRecord.Props = keyof EncryptedFileRecord.Props,
  > = $Osdk.Instance<EncryptedFileRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EncryptedFileRecord.Props = keyof EncryptedFileRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EncryptedFileRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EncryptedFileRecord';
  primaryKeyApiName: 'encryptedRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EncryptedFileRecord.ObjectSet;
    props: EncryptedFileRecord.Props;
    linksType: EncryptedFileRecord.Links;
    strictProps: EncryptedFileRecord.StrictProps;
    requiredProps: 'encryptedRecordId';
    apiName: 'EncryptedFileRecord';
    description: 'The sealed ciphertext of a file or revision in the WNFS store, sealed on one device host.';
    displayName: 'Encrypted File Record';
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
      deviceHost: $ObjectMetadata.Link<DeviceHost, false>;
      files: $ObjectMetadata.Link<File, true>;
      revisions: $ObjectMetadata.Link<Revision, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'encryptedRecordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CiphertextSha256'
       */
      ciphertextSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CiphertextSizeBytes'
       */
      ciphertextSizeBytes: $PropertyDef<'long', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeviceHostId'
       */
      deviceHostId: $PropertyDef<'string', 'nullable', 'single'>;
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
      encryptedRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevokedAt'
       */
      revokedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SealedAt'
       */
      sealedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SealState'
       */
      sealState: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.EncryptedFileRecord';
    status: 'ACTIVE';
    titleProperty: 'encryptedRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const EncryptedFileRecord = {
  type: 'object',
  apiName: 'EncryptedFileRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'encryptedRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EncryptedFileRecord',
  },
} satisfies EncryptedFileRecord & { internalDoNotUseMetadata: { rid: string } } as EncryptedFileRecord;

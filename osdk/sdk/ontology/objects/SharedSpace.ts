import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { File } from './File.js';
import type { Folder } from './Folder.js';
import type { Permission } from './Permission.js';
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

export namespace SharedSpace {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lifecycleState'
    | 'sharedSpaceId'
    | 'spaceName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly files: File.ObjectSet;
    readonly folders: Folder.ObjectSet;
    readonly members: Permission.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'LifecycleState'
     */
    readonly lifecycleState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SharedSpaceId'
     */
    readonly sharedSpaceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SpaceName'
     */
    readonly spaceName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SharedSpace, SharedSpace.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SharedSpace.Props = keyof SharedSpace.Props,
  > = $Osdk.Instance<SharedSpace, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SharedSpace.Props = keyof SharedSpace.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SharedSpace extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SharedSpace';
  primaryKeyApiName: 'sharedSpaceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SharedSpace.ObjectSet;
    props: SharedSpace.Props;
    linksType: SharedSpace.Links;
    strictProps: SharedSpace.StrictProps;
    requiredProps: 'sharedSpaceId';
    apiName: 'SharedSpace';
    description: 'A space whose files belong to its members together rather than to one owner (the shared drive counterpart).';
    displayName: 'Shared Space';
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
      files: $ObjectMetadata.Link<File, true>;
      folders: $ObjectMetadata.Link<Folder, true>;
      members: $ObjectMetadata.Link<Permission, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sharedSpaceId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'LifecycleState'
       */
      lifecycleState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SharedSpaceId'
       */
      sharedSpaceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpaceName'
       */
      spaceName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SharedSpace';
    status: 'ACTIVE';
    titleProperty: 'spaceName';
    type: 'object';
    visibility: undefined;
  };
}

export const SharedSpace = {
  type: 'object',
  apiName: 'SharedSpace',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sharedSpaceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SharedSpace',
  },
} satisfies SharedSpace & { internalDoNotUseMetadata: { rid: string } } as SharedSpace;

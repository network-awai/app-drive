import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { File } from './File.js';
import type { Person } from './Person.js';
import type { Revision } from './Revision.js';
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

export namespace Comment {
  export type PropertyKeys =
    | 'anchorRevisionId'
    | 'authorPersonId'
    | 'body'
    | 'commentId'
    | 'commentState'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fileId'
    | 'governanceStatus'
    | 'postedAt'
    | 'resolvedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly anchorRevision: $SingleLinkAccessor<Revision>;
    readonly author: $SingleLinkAccessor<Person>;
    readonly file: $SingleLinkAccessor<File>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnchorRevisionId'
     */
    readonly anchorRevisionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuthorPersonId'
     */
    readonly authorPersonId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Body'
     */
    readonly body: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CommentId'
     */
    readonly commentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CommentState'
     */
    readonly commentState: $PropType['string'] | undefined;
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
     *   display name: 'PostedAt'
     */
    readonly postedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResolvedAt'
     */
    readonly resolvedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Comment, Comment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Comment.Props = keyof Comment.Props,
  > = $Osdk.Instance<Comment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Comment.Props = keyof Comment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Comment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Comment';
  primaryKeyApiName: 'commentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Comment.ObjectSet;
    props: Comment.Props;
    linksType: Comment.Links;
    strictProps: Comment.StrictProps;
    requiredProps: 'commentId';
    apiName: 'Comment';
    description: 'A comment on a file, optionally anchored to a revision, open or resolved.';
    displayName: 'Comment';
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
      anchorRevision: $ObjectMetadata.Link<Revision, false>;
      author: $ObjectMetadata.Link<Person, false>;
      file: $ObjectMetadata.Link<File, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'commentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnchorRevisionId'
       */
      anchorRevisionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuthorPersonId'
       */
      authorPersonId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Body'
       */
      body: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommentId'
       */
      commentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommentState'
       */
      commentState: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'PostedAt'
       */
      postedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResolvedAt'
       */
      resolvedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.Comment';
    status: 'ACTIVE';
    titleProperty: 'commentId';
    type: 'object';
    visibility: undefined;
  };
}

export const Comment = {
  type: 'object',
  apiName: 'Comment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'commentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Comment',
  },
} satisfies Comment & { internalDoNotUseMetadata: { rid: string } } as Comment;

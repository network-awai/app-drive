import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace addComment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anchorRevisionId: {
      displayName: 'AnchorRevisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    authorPersonId: {
      displayName: 'AuthorPersonId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    body: {
      displayName: 'Body';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    commentId: {
      displayName: 'CommentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fileId: {
      displayName: 'FileId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postedAt: {
      displayName: 'PostedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Adds a comment to an active file.
   */
  export interface Params {
    readonly anchorRevisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly authorPersonId: ActionParam.PrimitiveType<'string'>;

    readonly body: ActionParam.PrimitiveType<'string'>;

    readonly commentId: ActionParam.PrimitiveType<'string'>;

    readonly fileId: ActionParam.PrimitiveType<'string'>;

    readonly postedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a comment to an active file.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: addComment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<addComment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a comment to an active file.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [anchorRevisionId]
 * @param {ActionParam.PrimitiveType<"string">} authorPersonId
 * @param {ActionParam.PrimitiveType<"string">} body
 * @param {ActionParam.PrimitiveType<"string">} commentId
 * @param {ActionParam.PrimitiveType<"string">} fileId
 * @param {ActionParam.PrimitiveType<"timestamp">} postedAt
 */
export interface addComment extends ActionDefinition<addComment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'addComment';
    description: 'Adds a comment to an active file.';
    displayName: 'Add Comment';
    modifiedEntities: {
      Comment: {
        created: true;
        modified: false;
      };
    };
    parameters: addComment.ParamsDefinition;
    rid: 'ri.action.add-comment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'add-comment';

    signatures: addComment.Signatures;
  };
  apiName: 'addComment';
  type: 'action';
  unsanitizedApiName: 'add-comment';
  osdkMetadata: typeof $osdkMetadata;
}

export const addComment: addComment = {
  apiName: 'addComment',
  type: 'action',
  unsanitizedApiName: 'add-comment',
  osdkMetadata: $osdkMetadata,
};

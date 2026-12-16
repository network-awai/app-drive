import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Comment } from '../objects/Comment.js';

export namespace deleteComment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Comment>;
    };
  };

  /**
   * Deletes a comment.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Comment>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deletes a comment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deleteComment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deleteComment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deletes a comment.
 * @param {ActionParam.ObjectType<Comment>} objectToDeleteParameter
 */
export interface deleteComment extends ActionDefinition<deleteComment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deleteComment';
    description: 'Deletes a comment.';
    displayName: 'Delete Comment';
    modifiedEntities: {};
    parameters: deleteComment.ParamsDefinition;
    rid: 'ri.action.delete-comment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-comment';

    signatures: deleteComment.Signatures;
  };
  apiName: 'deleteComment';
  type: 'action';
  unsanitizedApiName: 'delete-comment';
  osdkMetadata: typeof $osdkMetadata;
}

export const deleteComment: deleteComment = {
  apiName: 'deleteComment',
  type: 'action',
  unsanitizedApiName: 'delete-comment',
  osdkMetadata: $osdkMetadata,
};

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

export namespace resolveComment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commentState: {
      displayName: 'CommentState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Comment>;
    };
    resolvedAt: {
      displayName: 'ResolvedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Marks an open comment resolved.
   */
  export interface Params {
    readonly commentState: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Comment>;

    readonly resolvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an open comment resolved.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveComment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveComment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an open comment resolved.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} commentState
 * @param {ActionParam.ObjectType<Comment>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolvedAt]
 */
export interface resolveComment extends ActionDefinition<resolveComment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveComment';
    description: 'Marks an open comment resolved.';
    displayName: 'Resolve Comment';
    modifiedEntities: {
      Comment: {
        created: false;
        modified: true;
      };
    };
    parameters: resolveComment.ParamsDefinition;
    rid: 'ri.action.resolve-comment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-comment';

    signatures: resolveComment.Signatures;
  };
  apiName: 'resolveComment';
  type: 'action';
  unsanitizedApiName: 'resolve-comment';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveComment: resolveComment = {
  apiName: 'resolveComment',
  type: 'action',
  unsanitizedApiName: 'resolve-comment',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { File } from '../objects/File.js';

export namespace restoreRevision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    currentRevisionId: {
      displayName: 'CurrentRevisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<File>;
    };
  };

  /**
   * Makes an earlier revision of the file current; size, hash and sealed record follow the revision.
   */
  export interface Params {
    readonly currentRevisionId: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<File>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Makes an earlier revision of the file current; size, hash and sealed record follow the revision.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: restoreRevision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<restoreRevision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Makes an earlier revision of the file current; size, hash and sealed record follow the revision.
 * @param {ActionParam.PrimitiveType<"string">} currentRevisionId
 * @param {ActionParam.ObjectType<File>} objectToModifyParameter
 */
export interface restoreRevision extends ActionDefinition<restoreRevision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'restoreRevision';
    description: 'Makes an earlier revision of the file current; size, hash and sealed record follow the revision.';
    displayName: 'Restore Version';
    modifiedEntities: {
      File: {
        created: false;
        modified: true;
      };
    };
    parameters: restoreRevision.ParamsDefinition;
    rid: 'ri.action.restore-revision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'restore-revision';

    signatures: restoreRevision.Signatures;
  };
  apiName: 'restoreRevision';
  type: 'action';
  unsanitizedApiName: 'restore-revision';
  osdkMetadata: typeof $osdkMetadata;
}

export const restoreRevision: restoreRevision = {
  apiName: 'restoreRevision',
  type: 'action',
  unsanitizedApiName: 'restore-revision',
  osdkMetadata: $osdkMetadata,
};

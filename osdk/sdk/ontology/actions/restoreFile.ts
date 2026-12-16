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

export namespace restoreFile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    lifecycleState: {
      displayName: 'LifecycleState';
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
   * Restores a trashed file into its folder, which must be active.
   */
  export interface Params {
    readonly lifecycleState: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<File>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Restores a trashed file into its folder, which must be active.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: restoreFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<restoreFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Restores a trashed file into its folder, which must be active.
 * @param {ActionParam.PrimitiveType<"string">} lifecycleState
 * @param {ActionParam.ObjectType<File>} objectToModifyParameter
 */
export interface restoreFile extends ActionDefinition<restoreFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'restoreFile';
    description: 'Restores a trashed file into its folder, which must be active.';
    displayName: 'Restore File';
    modifiedEntities: {
      File: {
        created: false;
        modified: true;
      };
    };
    parameters: restoreFile.ParamsDefinition;
    rid: 'ri.action.restore-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'restore-file';

    signatures: restoreFile.Signatures;
  };
  apiName: 'restoreFile';
  type: 'action';
  unsanitizedApiName: 'restore-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const restoreFile: restoreFile = {
  apiName: 'restoreFile',
  type: 'action',
  unsanitizedApiName: 'restore-file',
  osdkMetadata: $osdkMetadata,
};

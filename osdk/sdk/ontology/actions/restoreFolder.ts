import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Folder } from '../objects/Folder.js';

export namespace restoreFolder {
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
      type: ActionMetadata.DataType.Object<Folder>;
    };
  };

  /**
   * Restores a trashed folder.
   */
  export interface Params {
    readonly lifecycleState: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Folder>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Restores a trashed folder.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: restoreFolder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<restoreFolder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Restores a trashed folder.
 * @param {ActionParam.PrimitiveType<"string">} lifecycleState
 * @param {ActionParam.ObjectType<Folder>} objectToModifyParameter
 */
export interface restoreFolder extends ActionDefinition<restoreFolder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'restoreFolder';
    description: 'Restores a trashed folder.';
    displayName: 'Restore Folder';
    modifiedEntities: {
      Folder: {
        created: false;
        modified: true;
      };
    };
    parameters: restoreFolder.ParamsDefinition;
    rid: 'ri.action.restore-folder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'restore-folder';

    signatures: restoreFolder.Signatures;
  };
  apiName: 'restoreFolder';
  type: 'action';
  unsanitizedApiName: 'restore-folder';
  osdkMetadata: typeof $osdkMetadata;
}

export const restoreFolder: restoreFolder = {
  apiName: 'restoreFolder',
  type: 'action',
  unsanitizedApiName: 'restore-folder',
  osdkMetadata: $osdkMetadata,
};

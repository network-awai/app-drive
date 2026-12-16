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

export namespace deleteFile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<File>;
    };
  };

  /**
   * Permanently deletes a file that is already in the trash.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<File>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Permanently deletes a file that is already in the trash.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deleteFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deleteFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Permanently deletes a file that is already in the trash.
 * @param {ActionParam.ObjectType<File>} objectToDeleteParameter
 */
export interface deleteFile extends ActionDefinition<deleteFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deleteFile';
    description: 'Permanently deletes a file that is already in the trash.';
    displayName: 'Delete File Forever';
    modifiedEntities: {};
    parameters: deleteFile.ParamsDefinition;
    rid: 'ri.action.delete-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-file';

    signatures: deleteFile.Signatures;
  };
  apiName: 'deleteFile';
  type: 'action';
  unsanitizedApiName: 'delete-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const deleteFile: deleteFile = {
  apiName: 'deleteFile',
  type: 'action',
  unsanitizedApiName: 'delete-file',
  osdkMetadata: $osdkMetadata,
};

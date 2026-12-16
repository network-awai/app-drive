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

export namespace moveFile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    folderId: {
      displayName: 'FolderId';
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
   * Moves an active file into another active folder.
   */
  export interface Params {
    readonly folderId: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<File>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Moves an active file into another active folder.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: moveFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<moveFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Moves an active file into another active folder.
 * @param {ActionParam.PrimitiveType<"string">} folderId
 * @param {ActionParam.ObjectType<File>} objectToModifyParameter
 */
export interface moveFile extends ActionDefinition<moveFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'moveFile';
    description: 'Moves an active file into another active folder.';
    displayName: 'Move File';
    modifiedEntities: {
      File: {
        created: false;
        modified: true;
      };
    };
    parameters: moveFile.ParamsDefinition;
    rid: 'ri.action.move-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'move-file';

    signatures: moveFile.Signatures;
  };
  apiName: 'moveFile';
  type: 'action';
  unsanitizedApiName: 'move-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const moveFile: moveFile = {
  apiName: 'moveFile',
  type: 'action',
  unsanitizedApiName: 'move-file',
  osdkMetadata: $osdkMetadata,
};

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

export namespace renameFolder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    folderName: {
      displayName: 'FolderName';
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
   * Renames an active folder.
   */
  export interface Params {
    readonly folderName: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Folder>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Renames an active folder.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renameFolder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renameFolder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Renames an active folder.
 * @param {ActionParam.PrimitiveType<"string">} folderName
 * @param {ActionParam.ObjectType<Folder>} objectToModifyParameter
 */
export interface renameFolder extends ActionDefinition<renameFolder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renameFolder';
    description: 'Renames an active folder.';
    displayName: 'Rename Folder';
    modifiedEntities: {
      Folder: {
        created: false;
        modified: true;
      };
    };
    parameters: renameFolder.ParamsDefinition;
    rid: 'ri.action.rename-folder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rename-folder';

    signatures: renameFolder.Signatures;
  };
  apiName: 'renameFolder';
  type: 'action';
  unsanitizedApiName: 'rename-folder';
  osdkMetadata: typeof $osdkMetadata;
}

export const renameFolder: renameFolder = {
  apiName: 'renameFolder',
  type: 'action',
  unsanitizedApiName: 'rename-folder',
  osdkMetadata: $osdkMetadata,
};

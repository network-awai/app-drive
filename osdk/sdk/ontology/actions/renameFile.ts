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

export namespace renameFile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    fileName: {
      displayName: 'FileName';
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
   * Renames an active file; the name must not be taken in its folder.
   */
  export interface Params {
    readonly fileName: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<File>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Renames an active file; the name must not be taken in its folder.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renameFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renameFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Renames an active file; the name must not be taken in its folder.
 * @param {ActionParam.PrimitiveType<"string">} fileName
 * @param {ActionParam.ObjectType<File>} objectToModifyParameter
 */
export interface renameFile extends ActionDefinition<renameFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renameFile';
    description: 'Renames an active file; the name must not be taken in its folder.';
    displayName: 'Rename File';
    modifiedEntities: {
      File: {
        created: false;
        modified: true;
      };
    };
    parameters: renameFile.ParamsDefinition;
    rid: 'ri.action.rename-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rename-file';

    signatures: renameFile.Signatures;
  };
  apiName: 'renameFile';
  type: 'action';
  unsanitizedApiName: 'rename-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const renameFile: renameFile = {
  apiName: 'renameFile',
  type: 'action',
  unsanitizedApiName: 'rename-file',
  osdkMetadata: $osdkMetadata,
};

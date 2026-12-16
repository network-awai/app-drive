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

export namespace trashFile {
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
    trashedAt: {
      displayName: 'TrashedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Moves an active file to the trash.
   */
  export interface Params {
    readonly lifecycleState: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<File>;

    readonly trashedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Moves an active file to the trash.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: trashFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<trashFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Moves an active file to the trash.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} lifecycleState
 * @param {ActionParam.ObjectType<File>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} [trashedAt]
 */
export interface trashFile extends ActionDefinition<trashFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'trashFile';
    description: 'Moves an active file to the trash.';
    displayName: 'Move File to Trash';
    modifiedEntities: {
      File: {
        created: false;
        modified: true;
      };
    };
    parameters: trashFile.ParamsDefinition;
    rid: 'ri.action.trash-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trash-file';

    signatures: trashFile.Signatures;
  };
  apiName: 'trashFile';
  type: 'action';
  unsanitizedApiName: 'trash-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const trashFile: trashFile = {
  apiName: 'trashFile',
  type: 'action',
  unsanitizedApiName: 'trash-file',
  osdkMetadata: $osdkMetadata,
};

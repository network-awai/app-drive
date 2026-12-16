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

export namespace trashFolder {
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
    trashedAt: {
      displayName: 'TrashedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Moves an active folder to the trash.
   */
  export interface Params {
    readonly lifecycleState: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Folder>;

    readonly trashedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Moves an active folder to the trash.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: trashFolder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<trashFolder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Moves an active folder to the trash.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} lifecycleState
 * @param {ActionParam.ObjectType<Folder>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} [trashedAt]
 */
export interface trashFolder extends ActionDefinition<trashFolder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'trashFolder';
    description: 'Moves an active folder to the trash.';
    displayName: 'Move Folder to Trash';
    modifiedEntities: {
      Folder: {
        created: false;
        modified: true;
      };
    };
    parameters: trashFolder.ParamsDefinition;
    rid: 'ri.action.trash-folder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trash-folder';

    signatures: trashFolder.Signatures;
  };
  apiName: 'trashFolder';
  type: 'action';
  unsanitizedApiName: 'trash-folder';
  osdkMetadata: typeof $osdkMetadata;
}

export const trashFolder: trashFolder = {
  apiName: 'trashFolder',
  type: 'action',
  unsanitizedApiName: 'trash-folder',
  osdkMetadata: $osdkMetadata,
};

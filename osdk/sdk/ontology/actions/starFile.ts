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

export namespace starFile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    isStarred: {
      displayName: 'IsStarred';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<File>;
    };
  };

  /**
   * Stars or unstars a file.
   */
  export interface Params {
    readonly isStarred: ActionParam.PrimitiveType<'boolean'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<File>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Stars or unstars a file.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: starFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<starFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Stars or unstars a file.
 * @param {ActionParam.PrimitiveType<"boolean">} isStarred
 * @param {ActionParam.ObjectType<File>} objectToModifyParameter
 */
export interface starFile extends ActionDefinition<starFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'starFile';
    description: 'Stars or unstars a file.';
    displayName: 'Star or Unstar File';
    modifiedEntities: {
      File: {
        created: false;
        modified: true;
      };
    };
    parameters: starFile.ParamsDefinition;
    rid: 'ri.action.star-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'star-file';

    signatures: starFile.Signatures;
  };
  apiName: 'starFile';
  type: 'action';
  unsanitizedApiName: 'star-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const starFile: starFile = {
  apiName: 'starFile',
  type: 'action',
  unsanitizedApiName: 'star-file',
  osdkMetadata: $osdkMetadata,
};

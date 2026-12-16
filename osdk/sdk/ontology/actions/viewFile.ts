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

export namespace viewFile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    lastViewedAt: {
      displayName: 'LastViewedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<File>;
    };
  };

  /**
   * Records that the user opened a file (feeds Recent).
   */
  export interface Params {
    readonly lastViewedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<File>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records that the user opened a file (feeds Recent).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: viewFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<viewFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records that the user opened a file (feeds Recent).
 * @param {ActionParam.PrimitiveType<"timestamp">} lastViewedAt
 * @param {ActionParam.ObjectType<File>} objectToModifyParameter
 */
export interface viewFile extends ActionDefinition<viewFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'viewFile';
    description: 'Records that the user opened a file (feeds Recent).';
    displayName: 'Open File';
    modifiedEntities: {
      File: {
        created: false;
        modified: true;
      };
    };
    parameters: viewFile.ParamsDefinition;
    rid: 'ri.action.view-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'view-file';

    signatures: viewFile.Signatures;
  };
  apiName: 'viewFile';
  type: 'action';
  unsanitizedApiName: 'view-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const viewFile: viewFile = {
  apiName: 'viewFile',
  type: 'action',
  unsanitizedApiName: 'view-file',
  osdkMetadata: $osdkMetadata,
};

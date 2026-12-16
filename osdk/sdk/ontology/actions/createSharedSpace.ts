import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createSharedSpace {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    sharedSpaceId: {
      displayName: 'SharedSpaceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    spaceName: {
      displayName: 'SpaceName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a shared space.
   */
  export interface Params {
    readonly sharedSpaceId: ActionParam.PrimitiveType<'string'>;

    readonly spaceName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a shared space.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createSharedSpace.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createSharedSpace.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a shared space.
 * @param {ActionParam.PrimitiveType<"string">} sharedSpaceId
 * @param {ActionParam.PrimitiveType<"string">} spaceName
 */
export interface createSharedSpace extends ActionDefinition<createSharedSpace.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createSharedSpace';
    description: 'Creates a shared space.';
    displayName: 'Create Shared Space';
    modifiedEntities: {
      SharedSpace: {
        created: true;
        modified: false;
      };
    };
    parameters: createSharedSpace.ParamsDefinition;
    rid: 'ri.action.create-shared-space';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-shared-space';

    signatures: createSharedSpace.Signatures;
  };
  apiName: 'createSharedSpace';
  type: 'action';
  unsanitizedApiName: 'create-shared-space';
  osdkMetadata: typeof $osdkMetadata;
}

export const createSharedSpace: createSharedSpace = {
  apiName: 'createSharedSpace',
  type: 'action',
  unsanitizedApiName: 'create-shared-space',
  osdkMetadata: $osdkMetadata,
};

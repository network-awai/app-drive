import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Permission } from '../objects/Permission.js';

export namespace unshare {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Permission>;
    };
    permissionState: {
      displayName: 'PermissionState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revokedAt: {
      displayName: 'RevokedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Revokes an active permission.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<Permission>;

    readonly permissionState: ActionParam.PrimitiveType<'string'>;

    readonly revokedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revokes an active permission.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: unshare.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<unshare.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revokes an active permission.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.ObjectType<Permission>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} permissionState
 * @param {ActionParam.PrimitiveType<"timestamp">} [revokedAt]
 */
export interface unshare extends ActionDefinition<unshare.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'unshare';
    description: 'Revokes an active permission.';
    displayName: 'Remove Access';
    modifiedEntities: {
      Permission: {
        created: false;
        modified: true;
      };
    };
    parameters: unshare.ParamsDefinition;
    rid: 'ri.action.unshare';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'unshare';

    signatures: unshare.Signatures;
  };
  apiName: 'unshare';
  type: 'action';
  unsanitizedApiName: 'unshare';
  osdkMetadata: typeof $osdkMetadata;
}

export const unshare: unshare = {
  apiName: 'unshare',
  type: 'action',
  unsanitizedApiName: 'unshare',
  osdkMetadata: $osdkMetadata,
};

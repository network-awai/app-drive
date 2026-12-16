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

export namespace changePermissionRole {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Permission>;
    };
    role: {
      displayName: 'Role';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Changes the role of an active permission.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<Permission>;

    readonly role: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Changes the role of an active permission.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: changePermissionRole.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<changePermissionRole.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Changes the role of an active permission.
 * @param {ActionParam.ObjectType<Permission>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} role
 */
export interface changePermissionRole extends ActionDefinition<changePermissionRole.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'changePermissionRole';
    description: 'Changes the role of an active permission.';
    displayName: 'Change Access';
    modifiedEntities: {
      Permission: {
        created: false;
        modified: true;
      };
    };
    parameters: changePermissionRole.ParamsDefinition;
    rid: 'ri.action.change-permission-role';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'change-permission-role';

    signatures: changePermissionRole.Signatures;
  };
  apiName: 'changePermissionRole';
  type: 'action';
  unsanitizedApiName: 'change-permission-role';
  osdkMetadata: typeof $osdkMetadata;
}

export const changePermissionRole: changePermissionRole = {
  apiName: 'changePermissionRole',
  type: 'action',
  unsanitizedApiName: 'change-permission-role',
  osdkMetadata: $osdkMetadata,
};

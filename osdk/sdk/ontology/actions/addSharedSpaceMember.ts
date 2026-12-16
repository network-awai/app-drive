import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace addSharedSpaceMember {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actor: {
      displayName: 'Actor';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    consentReceiptId: {
      displayName: 'ConsentReceiptId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    consentScope: {
      displayName: 'ConsentScope';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    containsPersonalData: {
      displayName: 'ContainsPersonalData';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    grantedAt: {
      displayName: 'GrantedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    granteeKind: {
      displayName: 'GranteeKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    granteePersonId: {
      displayName: 'GranteePersonId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    permissionId: {
      displayName: 'PermissionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    role: {
      displayName: 'Role';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sharedSpaceId: {
      displayName: 'SharedSpaceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Adds a renrakusaki Person to a shared space. Requires a consent receipt (KOTOBA-164).
   */
  export interface Params {
    readonly actor?: ActionParam.PrimitiveType<'string'> | null;

    readonly consentReceiptId?: ActionParam.PrimitiveType<'string'> | null;

    readonly consentScope?: ActionParam.PrimitiveType<'string'> | null;

    readonly containsPersonalData: ActionParam.PrimitiveType<'boolean'>;

    readonly grantedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly granteeKind: ActionParam.PrimitiveType<'string'>;

    readonly granteePersonId: ActionParam.PrimitiveType<'string'>;

    readonly permissionId: ActionParam.PrimitiveType<'string'>;

    readonly role: ActionParam.PrimitiveType<'string'>;

    readonly sharedSpaceId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a renrakusaki Person to a shared space. Requires a consent receipt (KOTOBA-164).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: addSharedSpaceMember.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<addSharedSpaceMember.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a renrakusaki Person to a shared space. Requires a consent receipt (KOTOBA-164).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actor]
 * @param {ActionParam.PrimitiveType<"string">} [consentReceiptId]
 * @param {ActionParam.PrimitiveType<"string">} [consentScope]
 * @param {ActionParam.PrimitiveType<"boolean">} containsPersonalData
 * @param {ActionParam.PrimitiveType<"timestamp">} grantedAt
 * @param {ActionParam.PrimitiveType<"string">} granteeKind
 * @param {ActionParam.PrimitiveType<"string">} granteePersonId
 * @param {ActionParam.PrimitiveType<"string">} permissionId
 * @param {ActionParam.PrimitiveType<"string">} role
 * @param {ActionParam.PrimitiveType<"string">} sharedSpaceId
 */
export interface addSharedSpaceMember extends ActionDefinition<addSharedSpaceMember.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'addSharedSpaceMember';
    description: 'Adds a renrakusaki Person to a shared space. Requires a consent receipt (KOTOBA-164).';
    displayName: 'Add Shared Space Member';
    modifiedEntities: {
      Permission: {
        created: true;
        modified: false;
      };
    };
    parameters: addSharedSpaceMember.ParamsDefinition;
    rid: 'ri.action.add-shared-space-member';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'add-shared-space-member';

    signatures: addSharedSpaceMember.Signatures;
  };
  apiName: 'addSharedSpaceMember';
  type: 'action';
  unsanitizedApiName: 'add-shared-space-member';
  osdkMetadata: typeof $osdkMetadata;
}

export const addSharedSpaceMember: addSharedSpaceMember = {
  apiName: 'addSharedSpaceMember',
  type: 'action',
  unsanitizedApiName: 'add-shared-space-member',
  osdkMetadata: $osdkMetadata,
};

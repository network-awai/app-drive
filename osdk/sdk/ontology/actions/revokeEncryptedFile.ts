import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { EncryptedFileRecord } from '../objects/EncryptedFileRecord.js';

export namespace revokeEncryptedFile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<EncryptedFileRecord>;
    };
    revokedAt: {
      displayName: 'RevokedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sealState: {
      displayName: 'SealState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Revokes a sealed record that no active file still uses.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<EncryptedFileRecord>;

    readonly revokedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sealState: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revokes a sealed record that no active file still uses.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeEncryptedFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeEncryptedFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revokes a sealed record that no active file still uses.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.ObjectType<EncryptedFileRecord>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} [revokedAt]
 * @param {ActionParam.PrimitiveType<"string">} sealState
 */
export interface revokeEncryptedFile extends ActionDefinition<revokeEncryptedFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeEncryptedFile';
    description: 'Revokes a sealed record that no active file still uses.';
    displayName: 'Revoke Encrypted File';
    modifiedEntities: {
      EncryptedFileRecord: {
        created: false;
        modified: true;
      };
    };
    parameters: revokeEncryptedFile.ParamsDefinition;
    rid: 'ri.action.revoke-encrypted-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-encrypted-file';

    signatures: revokeEncryptedFile.Signatures;
  };
  apiName: 'revokeEncryptedFile';
  type: 'action';
  unsanitizedApiName: 'revoke-encrypted-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeEncryptedFile: revokeEncryptedFile = {
  apiName: 'revokeEncryptedFile',
  type: 'action',
  unsanitizedApiName: 'revoke-encrypted-file',
  osdkMetadata: $osdkMetadata,
};

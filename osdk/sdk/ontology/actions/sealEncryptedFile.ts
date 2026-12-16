import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealEncryptedFile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ciphertextSha256: {
      displayName: 'CiphertextSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ciphertextSizeBytes: {
      displayName: 'CiphertextSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'long';
    };
    deviceHostId: {
      displayName: 'DeviceHostId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    encryptedRecordId: {
      displayName: 'EncryptedRecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sealedAt: {
      displayName: 'SealedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Records ciphertext sealed on an online device host.
   */
  export interface Params {
    readonly ciphertextSha256: ActionParam.PrimitiveType<'string'>;

    readonly ciphertextSizeBytes: ActionParam.PrimitiveType<'long'>;

    readonly deviceHostId: ActionParam.PrimitiveType<'string'>;

    readonly encryptedRecordId: ActionParam.PrimitiveType<'string'>;

    readonly sealedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records ciphertext sealed on an online device host.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealEncryptedFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealEncryptedFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records ciphertext sealed on an online device host.
 * @param {ActionParam.PrimitiveType<"string">} ciphertextSha256
 * @param {ActionParam.PrimitiveType<"long">} ciphertextSizeBytes
 * @param {ActionParam.PrimitiveType<"string">} deviceHostId
 * @param {ActionParam.PrimitiveType<"string">} encryptedRecordId
 * @param {ActionParam.PrimitiveType<"timestamp">} sealedAt
 */
export interface sealEncryptedFile extends ActionDefinition<sealEncryptedFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealEncryptedFile';
    description: 'Records ciphertext sealed on an online device host.';
    displayName: 'Seal Encrypted File';
    modifiedEntities: {
      EncryptedFileRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: sealEncryptedFile.ParamsDefinition;
    rid: 'ri.action.seal-encrypted-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-encrypted-file';

    signatures: sealEncryptedFile.Signatures;
  };
  apiName: 'sealEncryptedFile';
  type: 'action';
  unsanitizedApiName: 'seal-encrypted-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealEncryptedFile: sealEncryptedFile = {
  apiName: 'sealEncryptedFile',
  type: 'action',
  unsanitizedApiName: 'seal-encrypted-file',
  osdkMetadata: $osdkMetadata,
};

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
    contentHash: {
      displayName: 'ContentHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fileName: {
      displayName: 'FileName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fileSizeBytes: {
      displayName: 'FileSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sealAlgorithm: {
      displayName: 'SealAlgorithm';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Apply cryptographic sealing to a file record using passkey or device-bound key material, producing a sealed EncryptedFileRecord.
   */
  export interface Params {
    readonly contentHash: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fileName: ActionParam.PrimitiveType<'string'>;

    readonly fileSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sealAlgorithm?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply cryptographic sealing to a file record using passkey or device-bound key material, producing a sealed EncryptedFileRecord.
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
 * Apply cryptographic sealing to a file record using passkey or device-bound key material, producing a sealed EncryptedFileRecord.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contentHash
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fileName
 * @param {ActionParam.PrimitiveType<"integer">} fileSizeBytes
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevoked]
 * @param {ActionParam.PrimitiveType<"string">} [sealAlgorithm]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealEncryptedFile extends ActionDefinition<sealEncryptedFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealEncryptedFile';
    description: 'Apply cryptographic sealing to a file record using passkey or device-bound key material, producing a sealed EncryptedFileRecord.';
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

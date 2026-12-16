import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace uploadFile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contentSha256: {
      displayName: 'ContentSha256';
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
    fileId: {
      displayName: 'FileId';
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
    folderId: {
      displayName: 'FolderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mimeType: {
      displayName: 'MimeType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    modifiedAt: {
      displayName: 'ModifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ownerPersonId: {
      displayName: 'OwnerPersonId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sharedSpaceId: {
      displayName: 'SharedSpaceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sizeBytes: {
      displayName: 'SizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'long';
    };
  };

  /**
   * Adds a file to an active folder. The bytes must already be sealed in an EncryptedFileRecord.
   */
  export interface Params {
    readonly contentSha256: ActionParam.PrimitiveType<'string'>;

    readonly encryptedRecordId: ActionParam.PrimitiveType<'string'>;

    readonly fileId: ActionParam.PrimitiveType<'string'>;

    readonly fileName: ActionParam.PrimitiveType<'string'>;

    readonly folderId: ActionParam.PrimitiveType<'string'>;

    readonly mimeType: ActionParam.PrimitiveType<'string'>;

    readonly modifiedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ownerPersonId: ActionParam.PrimitiveType<'string'>;

    readonly sharedSpaceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sizeBytes: ActionParam.PrimitiveType<'long'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a file to an active folder. The bytes must already be sealed in an EncryptedFileRecord.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: uploadFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<uploadFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a file to an active folder. The bytes must already be sealed in an EncryptedFileRecord.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contentSha256
 * @param {ActionParam.PrimitiveType<"string">} encryptedRecordId
 * @param {ActionParam.PrimitiveType<"string">} fileId
 * @param {ActionParam.PrimitiveType<"string">} fileName
 * @param {ActionParam.PrimitiveType<"string">} folderId
 * @param {ActionParam.PrimitiveType<"string">} mimeType
 * @param {ActionParam.PrimitiveType<"timestamp">} modifiedAt
 * @param {ActionParam.PrimitiveType<"string">} ownerPersonId
 * @param {ActionParam.PrimitiveType<"string">} [sharedSpaceId]
 * @param {ActionParam.PrimitiveType<"long">} sizeBytes
 */
export interface uploadFile extends ActionDefinition<uploadFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'uploadFile';
    description: 'Adds a file to an active folder. The bytes must already be sealed in an EncryptedFileRecord.';
    displayName: 'Upload File';
    modifiedEntities: {
      File: {
        created: true;
        modified: false;
      };
    };
    parameters: uploadFile.ParamsDefinition;
    rid: 'ri.action.upload-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'upload-file';

    signatures: uploadFile.Signatures;
  };
  apiName: 'uploadFile';
  type: 'action';
  unsanitizedApiName: 'upload-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const uploadFile: uploadFile = {
  apiName: 'uploadFile',
  type: 'action',
  unsanitizedApiName: 'upload-file',
  osdkMetadata: $osdkMetadata,
};

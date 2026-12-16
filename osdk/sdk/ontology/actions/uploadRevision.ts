import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace uploadRevision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorPersonId: {
      displayName: 'AuthorPersonId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    keepForever: {
      displayName: 'KeepForever';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    revisionId: {
      displayName: 'RevisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revisionNumber: {
      displayName: 'RevisionNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    savedAt: {
      displayName: 'SavedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sizeBytes: {
      displayName: 'SizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'long';
    };
  };

  /**
   * Saves a new version of an active file and makes it current (size, hash, sealed record and modified time follow it). Revision numbers increase by one.
   */
  export interface Params {
    readonly authorPersonId: ActionParam.PrimitiveType<'string'>;

    readonly contentSha256: ActionParam.PrimitiveType<'string'>;

    readonly encryptedRecordId: ActionParam.PrimitiveType<'string'>;

    readonly fileId: ActionParam.PrimitiveType<'string'>;

    readonly keepForever: ActionParam.PrimitiveType<'boolean'>;

    readonly revisionId: ActionParam.PrimitiveType<'string'>;

    readonly revisionNumber: ActionParam.PrimitiveType<'integer'>;

    readonly savedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sizeBytes: ActionParam.PrimitiveType<'long'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Saves a new version of an active file and makes it current (size, hash, sealed record and modified time follow it). Revision numbers increase by one.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: uploadRevision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<uploadRevision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Saves a new version of an active file and makes it current (size, hash, sealed record and modified time follow it). Revision numbers increase by one.
 * @param {ActionParam.PrimitiveType<"string">} authorPersonId
 * @param {ActionParam.PrimitiveType<"string">} contentSha256
 * @param {ActionParam.PrimitiveType<"string">} encryptedRecordId
 * @param {ActionParam.PrimitiveType<"string">} fileId
 * @param {ActionParam.PrimitiveType<"boolean">} keepForever
 * @param {ActionParam.PrimitiveType<"string">} revisionId
 * @param {ActionParam.PrimitiveType<"integer">} revisionNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} savedAt
 * @param {ActionParam.PrimitiveType<"long">} sizeBytes
 */
export interface uploadRevision extends ActionDefinition<uploadRevision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'uploadRevision';
    description: 'Saves a new version of an active file and makes it current (size, hash, sealed record and modified time follow it). Revision numbers increase by one.';
    displayName: 'Upload New Version';
    modifiedEntities: {
      Revision: {
        created: true;
        modified: false;
      };
    };
    parameters: uploadRevision.ParamsDefinition;
    rid: 'ri.action.upload-revision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'upload-revision';

    signatures: uploadRevision.Signatures;
  };
  apiName: 'uploadRevision';
  type: 'action';
  unsanitizedApiName: 'upload-revision';
  osdkMetadata: typeof $osdkMetadata;
}

export const uploadRevision: uploadRevision = {
  apiName: 'uploadRevision',
  type: 'action',
  unsanitizedApiName: 'upload-revision',
  osdkMetadata: $osdkMetadata,
};

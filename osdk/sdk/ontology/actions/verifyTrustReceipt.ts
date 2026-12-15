import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyTrustReceipt {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    issuerDeviceId: {
      displayName: 'IssuerDeviceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    receiptHash: {
      displayName: 'ReceiptHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signatureAlgorithm: {
      displayName: 'SignatureAlgorithm';
      multiplicity: false;
      nullable: false;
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
   * Validate the cryptographic signature of a trust receipt against the issuer device's public key and receipt-trust configuration.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly issuerDeviceId: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly receiptHash: ActionParam.PrimitiveType<'string'>;

    readonly signatureAlgorithm: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validate the cryptographic signature of a trust receipt against the issuer device's public key and receipt-trust configuration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyTrustReceipt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyTrustReceipt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validate the cryptographic signature of a trust receipt against the issuer device's public key and receipt-trust configuration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"string">} issuerDeviceId
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} receiptHash
 * @param {ActionParam.PrimitiveType<"string">} signatureAlgorithm
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyTrustReceipt extends ActionDefinition<verifyTrustReceipt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyTrustReceipt';
    description: "Validate the cryptographic signature of a trust receipt against the issuer device's public key and receipt-trust configuration.";
    displayName: 'Verify Trust Receipt';
    modifiedEntities: {
      TrustReceipt: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyTrustReceipt.ParamsDefinition;
    rid: 'ri.action.verify-trust-receipt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-trust-receipt';

    signatures: verifyTrustReceipt.Signatures;
  };
  apiName: 'verifyTrustReceipt';
  type: 'action';
  unsanitizedApiName: 'verify-trust-receipt';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyTrustReceipt: verifyTrustReceipt = {
  apiName: 'verifyTrustReceipt',
  type: 'action',
  unsanitizedApiName: 'verify-trust-receipt',
  osdkMetadata: $osdkMetadata,
};

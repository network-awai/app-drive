import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateDelivery {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryStatus: {
      displayName: 'DeliveryStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    initiatedAt: {
      displayName: 'InitiatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pipelineMode: {
      displayName: 'PipelineMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retryCount: {
      displayName: 'RetryCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    targetDeviceId: {
      displayName: 'TargetDeviceId';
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
   * Create and start a new delivery pipeline to push an encrypted file payload to a target device host.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryStatus: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly initiatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pipelineMode: ActionParam.PrimitiveType<'string'>;

    readonly retryCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly targetDeviceId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create and start a new delivery pipeline to push an encrypted file payload to a target device host.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateDelivery.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateDelivery.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create and start a new delivery pipeline to push an encrypted file payload to a target device host.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deliveryStatus
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [initiatedAt]
 * @param {ActionParam.PrimitiveType<"string">} pipelineMode
 * @param {ActionParam.PrimitiveType<"integer">} [retryCount]
 * @param {ActionParam.PrimitiveType<"string">} targetDeviceId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateDelivery extends ActionDefinition<initiateDelivery.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateDelivery';
    description: 'Create and start a new delivery pipeline to push an encrypted file payload to a target device host.';
    displayName: 'Initiate Delivery';
    modifiedEntities: {
      DeliveryPipeline: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateDelivery.ParamsDefinition;
    rid: 'ri.action.initiate-delivery';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-delivery';

    signatures: initiateDelivery.Signatures;
  };
  apiName: 'initiateDelivery';
  type: 'action';
  unsanitizedApiName: 'initiate-delivery';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateDelivery: initiateDelivery = {
  apiName: 'initiateDelivery',
  type: 'action',
  unsanitizedApiName: 'initiate-delivery',
  osdkMetadata: $osdkMetadata,
};

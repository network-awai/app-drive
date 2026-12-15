import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureSyncSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    fileCount: {
      displayName: 'FileCount';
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
    snapshotHash: {
      displayName: 'SnapshotHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceDeviceId: {
      displayName: 'SourceDeviceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalSizeBytes: {
      displayName: 'TotalSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Generate a point-in-time snapshot of the current WNFS tree state for incremental synchronization.
   */
  export interface Params {
    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fileCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly snapshotHash: ActionParam.PrimitiveType<'string'>;

    readonly sourceDeviceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate a point-in-time snapshot of the current WNFS tree state for incremental synchronization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureSyncSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureSyncSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate a point-in-time snapshot of the current WNFS tree state for incremental synchronization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} fileCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} snapshotHash
 * @param {ActionParam.PrimitiveType<"string">} [sourceDeviceId]
 * @param {ActionParam.PrimitiveType<"integer">} totalSizeBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureSyncSnapshot extends ActionDefinition<captureSyncSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureSyncSnapshot';
    description: 'Generate a point-in-time snapshot of the current WNFS tree state for incremental synchronization.';
    displayName: 'Capture Sync Snapshot';
    modifiedEntities: {
      SyncSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: captureSyncSnapshot.ParamsDefinition;
    rid: 'ri.action.capture-sync-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-sync-snapshot';

    signatures: captureSyncSnapshot.Signatures;
  };
  apiName: 'captureSyncSnapshot';
  type: 'action';
  unsanitizedApiName: 'capture-sync-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureSyncSnapshot: captureSyncSnapshot = {
  apiName: 'captureSyncSnapshot',
  type: 'action',
  unsanitizedApiName: 'capture-sync-snapshot',
  osdkMetadata: $osdkMetadata,
};

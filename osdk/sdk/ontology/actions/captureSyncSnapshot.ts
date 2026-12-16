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
      nullable: false;
      type: 'timestamp';
    };
    deviceHostId: {
      displayName: 'DeviceHostId';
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
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    snapshotDigest: {
      displayName: 'SnapshotDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalSizeBytes: {
      displayName: 'TotalSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'long';
    };
  };

  /**
   * Records a snapshot of an online device's file tree.
   */
  export interface Params {
    readonly capturedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deviceHostId: ActionParam.PrimitiveType<'string'>;

    readonly fileCount: ActionParam.PrimitiveType<'integer'>;

    readonly isComplete: ActionParam.PrimitiveType<'boolean'>;

    readonly snapshotDigest: ActionParam.PrimitiveType<'string'>;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly totalSizeBytes: ActionParam.PrimitiveType<'long'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a snapshot of an online device's file tree.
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
 * Records a snapshot of an online device's file tree.
 * @param {ActionParam.PrimitiveType<"timestamp">} capturedAt
 * @param {ActionParam.PrimitiveType<"string">} deviceHostId
 * @param {ActionParam.PrimitiveType<"integer">} fileCount
 * @param {ActionParam.PrimitiveType<"boolean">} isComplete
 * @param {ActionParam.PrimitiveType<"string">} snapshotDigest
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"long">} totalSizeBytes
 */
export interface captureSyncSnapshot extends ActionDefinition<captureSyncSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureSyncSnapshot';
    description: "Records a snapshot of an online device's file tree.";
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

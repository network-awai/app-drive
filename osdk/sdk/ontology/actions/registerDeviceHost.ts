import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDeviceHost {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationScore: {
      displayName: 'AttestationScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    deviceHostId: {
      displayName: 'DeviceHostId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deviceName: {
      displayName: 'DeviceName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    platformType: {
      displayName: 'PlatformType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Registers one of the user's devices.
   */
  export interface Params {
    readonly attestationScore: ActionParam.PrimitiveType<'double'>;

    readonly deviceHostId: ActionParam.PrimitiveType<'string'>;

    readonly deviceName: ActionParam.PrimitiveType<'string'>;

    readonly platformType: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers one of the user's devices.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDeviceHost.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDeviceHost.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers one of the user's devices.
 * @param {ActionParam.PrimitiveType<"double">} attestationScore
 * @param {ActionParam.PrimitiveType<"string">} deviceHostId
 * @param {ActionParam.PrimitiveType<"string">} deviceName
 * @param {ActionParam.PrimitiveType<"string">} platformType
 * @param {ActionParam.PrimitiveType<"timestamp">} registeredAt
 */
export interface registerDeviceHost extends ActionDefinition<registerDeviceHost.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDeviceHost';
    description: "Registers one of the user's devices.";
    displayName: 'Register Device';
    modifiedEntities: {
      DeviceHost: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDeviceHost.ParamsDefinition;
    rid: 'ri.action.register-device-host';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-device-host';

    signatures: registerDeviceHost.Signatures;
  };
  apiName: 'registerDeviceHost';
  type: 'action';
  unsanitizedApiName: 'register-device-host';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDeviceHost: registerDeviceHost = {
  apiName: 'registerDeviceHost',
  type: 'action',
  unsanitizedApiName: 'register-device-host',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { DeviceHost } from '../objects/DeviceHost.js';

export namespace setDeviceOnline {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    isOnline: {
      displayName: 'IsOnline';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<DeviceHost>;
    };
  };

  /**
   * Records whether a device is online.
   */
  export interface Params {
    readonly isOnline: ActionParam.PrimitiveType<'boolean'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<DeviceHost>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records whether a device is online.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: setDeviceOnline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<setDeviceOnline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records whether a device is online.
 * @param {ActionParam.PrimitiveType<"boolean">} isOnline
 * @param {ActionParam.ObjectType<DeviceHost>} objectToModifyParameter
 */
export interface setDeviceOnline extends ActionDefinition<setDeviceOnline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'setDeviceOnline';
    description: 'Records whether a device is online.';
    displayName: 'Set Device Online State';
    modifiedEntities: {
      DeviceHost: {
        created: false;
        modified: true;
      };
    };
    parameters: setDeviceOnline.ParamsDefinition;
    rid: 'ri.action.set-device-online';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'set-device-online';

    signatures: setDeviceOnline.Signatures;
  };
  apiName: 'setDeviceOnline';
  type: 'action';
  unsanitizedApiName: 'set-device-online';
  osdkMetadata: typeof $osdkMetadata;
}

export const setDeviceOnline: setDeviceOnline = {
  apiName: 'setDeviceOnline',
  type: 'action',
  unsanitizedApiName: 'set-device-online',
  osdkMetadata: $osdkMetadata,
};

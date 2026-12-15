import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncOmniverseConfig {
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
    gpuAdapter: {
      displayName: 'GpuAdapter';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastSync: {
      displayName: 'LastSync';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    physXenabled: {
      displayName: 'PhysXenabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    usdPath: {
      displayName: 'UsdPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Synchronizes the Omniverse configuration with the native PhysX/USD substrate, updating the last-sync timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gpuAdapter: ActionParam.PrimitiveType<'string'>;

    readonly lastSync?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly physXenabled: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly usdPath: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Synchronizes the Omniverse configuration with the native PhysX/USD substrate, updating the last-sync timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncOmniverseConfig.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncOmniverseConfig.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Synchronizes the Omniverse configuration with the native PhysX/USD substrate, updating the last-sync timestamp.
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
 * @param {ActionParam.PrimitiveType<"string">} gpuAdapter
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSync]
 * @param {ActionParam.PrimitiveType<"boolean">} physXenabled
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} usdPath
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncOmniverseConfig extends ActionDefinition<syncOmniverseConfig.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncOmniverseConfig';
    description: 'Synchronizes the Omniverse configuration with the native PhysX/USD substrate, updating the last-sync timestamp.';
    displayName: 'Sync Omniverse Config';
    modifiedEntities: {
      OmniverseConfig: {
        created: true;
        modified: false;
      };
    };
    parameters: syncOmniverseConfig.ParamsDefinition;
    rid: 'ri.action.sync-omniverse-config';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-omniverse-config';

    signatures: syncOmniverseConfig.Signatures;
  };
  apiName: 'syncOmniverseConfig';
  type: 'action';
  unsanitizedApiName: 'sync-omniverse-config';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncOmniverseConfig: syncOmniverseConfig = {
  apiName: 'syncOmniverseConfig',
  type: 'action',
  unsanitizedApiName: 'sync-omniverse-config',
  osdkMetadata: $osdkMetadata,
};

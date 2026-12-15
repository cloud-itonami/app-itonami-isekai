import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateHeightmapColor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'Active';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    colorHex: {
      displayName: 'ColorHex';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maxElevation: {
      displayName: 'MaxElevation';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    minElevation: {
      displayName: 'MinElevation';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    paletteName: {
      displayName: 'PaletteName';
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
   * Toggles the active state of a heightmap color band, applying it to the scene's terrain rendering.
   */
  export interface Params {
    readonly active?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly colorHex?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maxElevation: ActionParam.PrimitiveType<'double'>;

    readonly minElevation: ActionParam.PrimitiveType<'double'>;

    readonly paletteName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Toggles the active state of a heightmap color band, applying it to the scene's terrain rendering.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateHeightmapColor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateHeightmapColor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Toggles the active state of a heightmap color band, applying it to the scene's terrain rendering.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [active]
 * @param {ActionParam.PrimitiveType<"string">} [colorHex]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} maxElevation
 * @param {ActionParam.PrimitiveType<"double">} minElevation
 * @param {ActionParam.PrimitiveType<"string">} paletteName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateHeightmapColor extends ActionDefinition<activateHeightmapColor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateHeightmapColor';
    description: "Toggles the active state of a heightmap color band, applying it to the scene's terrain rendering.";
    displayName: 'Activate Heightmap Color';
    modifiedEntities: {
      HeightmapColor: {
        created: true;
        modified: false;
      };
    };
    parameters: activateHeightmapColor.ParamsDefinition;
    rid: 'ri.action.activate-heightmap-color';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-heightmap-color';

    signatures: activateHeightmapColor.Signatures;
  };
  apiName: 'activateHeightmapColor';
  type: 'action';
  unsanitizedApiName: 'activate-heightmap-color';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateHeightmapColor: activateHeightmapColor = {
  apiName: 'activateHeightmapColor',
  type: 'action',
  unsanitizedApiName: 'activate-heightmap-color',
  osdkMetadata: $osdkMetadata,
};

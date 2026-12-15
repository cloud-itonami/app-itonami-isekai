import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace tickDecField {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentValue: {
      displayName: 'CurrentValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    fieldKind: {
      displayName: 'FieldKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fieldType: {
      displayName: 'FieldType';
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
    lastTick: {
      displayName: 'LastTick';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    resolution: {
      displayName: 'Resolution';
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
   * Advances the DEC field simulation by one tick, updating the current value and last-tick timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fieldKind: ActionParam.PrimitiveType<'string'>;

    readonly fieldType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastTick?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly resolution: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances the DEC field simulation by one tick, updating the current value and last-tick timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: tickDecField.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<tickDecField.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advances the DEC field simulation by one tick, updating the current value and last-tick timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [currentValue]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fieldKind
 * @param {ActionParam.PrimitiveType<"string">} fieldType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastTick]
 * @param {ActionParam.PrimitiveType<"integer">} resolution
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface tickDecField extends ActionDefinition<tickDecField.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'tickDecField';
    description: 'Advances the DEC field simulation by one tick, updating the current value and last-tick timestamp.';
    displayName: 'Tick DEC Field';
    modifiedEntities: {
      DecField: {
        created: true;
        modified: false;
      };
    };
    parameters: tickDecField.ParamsDefinition;
    rid: 'ri.action.tick-dec-field';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'tick-dec-field';

    signatures: tickDecField.Signatures;
  };
  apiName: 'tickDecField';
  type: 'action';
  unsanitizedApiName: 'tick-dec-field';
  osdkMetadata: typeof $osdkMetadata;
}

export const tickDecField: tickDecField = {
  apiName: 'tickDecField',
  type: 'action',
  unsanitizedApiName: 'tick-dec-field',
  osdkMetadata: $osdkMetadata,
};

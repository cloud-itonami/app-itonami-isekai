import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runPlaytestIteration {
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
    iterationNumber: {
      displayName: 'IterationNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    outcome: {
      displayName: 'Outcome';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runAt: {
      displayName: 'RunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    tuningDelta: {
      displayName: 'TuningDelta';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    visionScore: {
      displayName: 'VisionScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Executes a single playtest iteration against the current scene, computing vision score and tuning delta.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iterationNumber: ActionParam.PrimitiveType<'integer'>;

    readonly outcome?: ActionParam.PrimitiveType<'string'> | null;

    readonly runAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly tuningDelta: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly visionScore: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a single playtest iteration against the current scene, computing vision score and tuning delta.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runPlaytestIteration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runPlaytestIteration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a single playtest iteration against the current scene, computing vision score and tuning delta.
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
 * @param {ActionParam.PrimitiveType<"integer">} iterationNumber
 * @param {ActionParam.PrimitiveType<"string">} [outcome]
 * @param {ActionParam.PrimitiveType<"timestamp">} [runAt]
 * @param {ActionParam.PrimitiveType<"double">} tuningDelta
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} visionScore
 */
export interface runPlaytestIteration extends ActionDefinition<runPlaytestIteration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runPlaytestIteration';
    description: 'Executes a single playtest iteration against the current scene, computing vision score and tuning delta.';
    displayName: 'Run Playtest Iteration';
    modifiedEntities: {
      PlaytestIteration: {
        created: true;
        modified: false;
      };
    };
    parameters: runPlaytestIteration.ParamsDefinition;
    rid: 'ri.action.run-playtest-iteration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-playtest-iteration';

    signatures: runPlaytestIteration.Signatures;
  };
  apiName: 'runPlaytestIteration';
  type: 'action';
  unsanitizedApiName: 'run-playtest-iteration';
  osdkMetadata: typeof $osdkMetadata;
}

export const runPlaytestIteration: runPlaytestIteration = {
  apiName: 'runPlaytestIteration',
  type: 'action',
  unsanitizedApiName: 'run-playtest-iteration',
  osdkMetadata: $osdkMetadata,
};

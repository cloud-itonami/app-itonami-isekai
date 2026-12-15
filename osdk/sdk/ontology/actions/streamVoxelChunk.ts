import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace streamVoxelChunk {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chunkIndex: {
      displayName: 'ChunkIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    density: {
      displayName: 'Density';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    originX: {
      displayName: 'OriginX';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    originY: {
      displayName: 'OriginY';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    originZ: {
      displayName: 'OriginZ';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    streamed: {
      displayName: 'Streamed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Marks a voxel chunk as streamed to the render pipeline, triggering GPU adapter upload.
   */
  export interface Params {
    readonly chunkIndex: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly density?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originX: ActionParam.PrimitiveType<'integer'>;

    readonly originY: ActionParam.PrimitiveType<'integer'>;

    readonly originZ?: ActionParam.PrimitiveType<'integer'> | null;

    readonly streamed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a voxel chunk as streamed to the render pipeline, triggering GPU adapter upload.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: streamVoxelChunk.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<streamVoxelChunk.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a voxel chunk as streamed to the render pipeline, triggering GPU adapter upload.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} chunkIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [density]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} originX
 * @param {ActionParam.PrimitiveType<"integer">} originY
 * @param {ActionParam.PrimitiveType<"integer">} [originZ]
 * @param {ActionParam.PrimitiveType<"boolean">} [streamed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface streamVoxelChunk extends ActionDefinition<streamVoxelChunk.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'streamVoxelChunk';
    description: 'Marks a voxel chunk as streamed to the render pipeline, triggering GPU adapter upload.';
    displayName: 'Stream Voxel Chunk';
    modifiedEntities: {
      VoxelChunk: {
        created: true;
        modified: false;
      };
    };
    parameters: streamVoxelChunk.ParamsDefinition;
    rid: 'ri.action.stream-voxel-chunk';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'stream-voxel-chunk';

    signatures: streamVoxelChunk.Signatures;
  };
  apiName: 'streamVoxelChunk';
  type: 'action';
  unsanitizedApiName: 'stream-voxel-chunk';
  osdkMetadata: typeof $osdkMetadata;
}

export const streamVoxelChunk: streamVoxelChunk = {
  apiName: 'streamVoxelChunk',
  type: 'action',
  unsanitizedApiName: 'stream-voxel-chunk',
  osdkMetadata: $osdkMetadata,
};

import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-isekai under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVoxelChunk = defineObject({
  apiName: "VoxelChunk",
  displayName: "Voxel Chunk",
  pluralDisplayName: "Voxel Chunks",
  description: "A spatial chunk of the voxel world produced by the voxel-world streaming kernel, representing a bounded region of the isekai terrain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chunkIndex: int(),
    originX: int(),
    originY: int(),
    originZ: int(),
    density: dbl(),
    streamed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDecField = defineObject({
  apiName: "DecField",
  displayName: "DEC Field",
  pluralDisplayName: "DEC Fields",
  description: "A Discrete Element Continuum scalar, edge, or face field used in the per-frame simulation tick (heat, moisture, wind, EM).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fieldType: str(),
    fieldKind: str(),
    resolution: int(),
    currentValue: dbl(),
    lastTick: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSceneDefinition = defineObject({
  apiName: "SceneDefinition",
  displayName: "Scene Definition",
  pluralDisplayName: "Scene Definitions",
  description: "An EDN-serialized scene configuration consumed by the scene generation and rendering pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneName: str(),
    blueprintId: str(),
    isicCode: str(),
    generatedAt: ts(),
    renderReady: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlaytestIteration = defineObject({
  apiName: "PlaytestIteration",
  displayName: "Playtest Iteration",
  pluralDisplayName: "Playtest Iterations",
  description: "A single iteration of the coscientist playtest loop, capturing tuning parameters, vision scores, and outcome metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iterationNumber: int(),
    visionScore: dbl(),
    tuningDelta: dbl(),
    outcome: str(),
    runAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHeightmapColor = defineObject({
  apiName: "HeightmapColor",
  displayName: "Heightmap Color",
  pluralDisplayName: "Heightmap Colors",
  description: "A heightmap-derived color mapping used to assign terrain colors based on elevation bands.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    paletteName: str(),
    minElevation: dbl(),
    maxElevation: dbl(),
    colorHex: str(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOmniverseConfig = defineObject({
  apiName: "OmniverseConfig",
  displayName: "Omniverse Configuration",
  pluralDisplayName: "Omniverse Configurations",
  description: "Configuration record for the Omniverse/PhysX/USD facade integration, bridging portable kernels to native simulation substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    usdPath: str(),
    physXenabled: bool(),
    gpuAdapter: str(),
    lastSync: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVoxelChunkContainsDecField = defineLink({
  apiName: "voxelChunkContainsDecField",
  one: {
    object: objVoxelChunk,
    metadata: {
      apiName: "decFields",
      displayName: "decFields",
      pluralDisplayName: "decFields",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDecField,
    metadata: {
      apiName: "containingVoxelChunk",
      displayName: "containingVoxelChunk",
      pluralDisplayName: "containingVoxelChunk",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSceneDefinitionReferencesVoxelChunk = defineLink({
  apiName: "sceneDefinitionReferencesVoxelChunk",
  one: {
    object: objSceneDefinition,
    metadata: {
      apiName: "voxelChunks",
      displayName: "voxelChunks",
      pluralDisplayName: "voxelChunks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoxelChunk,
    metadata: {
      apiName: "referencingSceneDefinition",
      displayName: "referencingSceneDefinition",
      pluralDisplayName: "referencingSceneDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlaytestIterationEvaluatesSceneDefinition = defineLink({
  apiName: "playtestIterationEvaluatesSceneDefinition",
  one: {
    object: objPlaytestIteration,
    metadata: {
      apiName: "evaluatedSceneDefinitions",
      displayName: "evaluatedSceneDefinitions",
      pluralDisplayName: "evaluatedSceneDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSceneDefinition,
    metadata: {
      apiName: "evaluatingPlaytestIteration",
      displayName: "evaluatingPlaytestIteration",
      pluralDisplayName: "evaluatingPlaytestIteration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHeightmapColorAppliedToSceneDefinition = defineLink({
  apiName: "heightmapColorAppliedToSceneDefinition",
  one: {
    object: objHeightmapColor,
    metadata: {
      apiName: "appliedSceneDefinitions",
      displayName: "appliedSceneDefinitions",
      pluralDisplayName: "appliedSceneDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSceneDefinition,
    metadata: {
      apiName: "applyingHeightmapColor",
      displayName: "applyingHeightmapColor",
      pluralDisplayName: "applyingHeightmapColor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOmniverseConfigBridgesSceneDefinition = defineLink({
  apiName: "omniverseConfigBridgesSceneDefinition",
  one: {
    object: objOmniverseConfig,
    metadata: {
      apiName: "bridgedSceneDefinitions",
      displayName: "bridgedSceneDefinitions",
      pluralDisplayName: "bridgedSceneDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSceneDefinition,
    metadata: {
      apiName: "bridgingOmniverseConfig",
      displayName: "bridgingOmniverseConfig",
      pluralDisplayName: "bridgingOmniverseConfig",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionStreamVoxelChunk = defineCreateObjectAction({
  objectType: objVoxelChunk,
  apiName: "stream-voxel-chunk",
  displayName: "Stream Voxel Chunk",
  description: "Marks a voxel chunk as streamed to the render pipeline, triggering GPU adapter upload.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chunkIndex: reqInt(),
    originX: reqInt(),
    originY: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTickDecField = defineCreateObjectAction({
  objectType: objDecField,
  apiName: "tick-dec-field",
  displayName: "Tick DEC Field",
  description: "Advances the DEC field simulation by one tick, updating the current value and last-tick timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fieldType: reqStr(),
    fieldKind: reqStr(),
    resolution: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateSceneDefinition = defineCreateObjectAction({
  objectType: objSceneDefinition,
  apiName: "generate-scene-definition",
  displayName: "Generate Scene Definition",
  description: "Invokes the gen_scene script to produce or regenerate a scene definition from blueprint and voxel data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sceneName: reqStr(),
    blueprintId: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunPlaytestIteration = defineCreateObjectAction({
  objectType: objPlaytestIteration,
  apiName: "run-playtest-iteration",
  displayName: "Run Playtest Iteration",
  description: "Executes a single playtest iteration against the current scene, computing vision score and tuning delta.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iterationNumber: reqInt(),
    visionScore: reqDbl(),
    tuningDelta: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateHeightmapColor = defineCreateObjectAction({
  objectType: objHeightmapColor,
  apiName: "activate-heightmap-color",
  displayName: "Activate Heightmap Color",
  description: "Toggles the active state of a heightmap color band, applying it to the scene's terrain rendering.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    paletteName: reqStr(),
    minElevation: reqDbl(),
    maxElevation: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncOmniverseConfig = defineCreateObjectAction({
  objectType: objOmniverseConfig,
  apiName: "sync-omniverse-config",
  displayName: "Sync Omniverse Config",
  description: "Synchronizes the Omniverse configuration with the native PhysX/USD substrate, updating the last-sync timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    usdPath: reqStr(),
    physXenabled: reqBool(),
    gpuAdapter: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

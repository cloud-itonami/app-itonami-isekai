import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVoxelChunk = defineObject({
  apiName: "VoxelChunk",
  displayName: "Voxel Chunk",
  pluralDisplayName: "Voxel Chunks",
  description: "A spatial chunk of the voxel world grid streamed from the omniverse substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chunkCoordinates: str(),
    voxelDensity: dbl(),
    streamedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDecField = defineObject({
  apiName: "DecField",
  displayName: "DEC Field",
  pluralDisplayName: "DEC Fields",
  description: "A discrete element continuum field (heat, moisture, wind, or EM) coupled to voxel state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fieldType: str(),
    scalarValue: dbl(),
    tickCount: int(),
    lastTickAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHeightmapColor = defineObject({
  apiName: "HeightmapColor",
  displayName: "Heightmap Color",
  pluralDisplayName: "Heightmap Colors",
  description: "Terrain heightmap with associated color palette data for scene rendering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    paletteIndex: int(),
    elevationValue: dbl(),
    colorHex: str(),
    isGenerated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSceneDefinition = defineObject({
  apiName: "SceneDefinition",
  displayName: "Scene Definition",
  pluralDisplayName: "Scene Definitions",
  description: "A declarative scene specification consumed by the omniverse renderer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneName: str(),
    generationSeed: int(),
    generatedAt: ts(),
    isValid: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOmniverseConfig = defineObject({
  apiName: "OmniverseConfig",
  displayName: "Omniverse Configuration",
  pluralDisplayName: "Omniverse Configurations",
  description: "Synchronized configuration state for the Omniverse/PhysX/USD facade.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    configVersion: str(),
    syncedAt: ts(),
    physXenabled: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlaytestIteration = defineObject({
  apiName: "PlaytestIteration",
  displayName: "Playtest Iteration",
  pluralDisplayName: "Playtest Iterations",
  description: "A tracked iteration of playtesting with vision-score and tuning results.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iterationNumber: int(),
    visionScore: dbl(),
    executedAt: ts(),
    isApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkSceneDefinitionReferencesHeightmapColor = defineLink({
  apiName: "sceneDefinitionReferencesHeightmapColor",
  one: {
    object: objSceneDefinition,
    metadata: {
      apiName: "heightmapColors",
      displayName: "heightmapColors",
      pluralDisplayName: "heightmapColors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHeightmapColor,
    metadata: {
      apiName: "referencingSceneDefinition",
      displayName: "referencingSceneDefinition",
      pluralDisplayName: "referencingSceneDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSceneDefinitionBoundToOmniverseConfig = defineLink({
  apiName: "sceneDefinitionBoundToOmniverseConfig",
  one: {
    object: objSceneDefinition,
    metadata: {
      apiName: "boundOmniverseConfig",
      displayName: "boundOmniverseConfig",
      pluralDisplayName: "boundOmniverseConfig",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOmniverseConfig,
    metadata: {
      apiName: "referencingSceneDefinitions",
      displayName: "referencingSceneDefinitions",
      pluralDisplayName: "referencingSceneDefinitions",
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
      apiName: "evaluatingPlaytestIterations",
      displayName: "evaluatingPlaytestIterations",
      pluralDisplayName: "evaluatingPlaytestIterations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVoxelChunkRenderedByHeightmapColor = defineLink({
  apiName: "voxelChunkRenderedByHeightmapColor",
  one: {
    object: objHeightmapColor,
    metadata: {
      apiName: "renderedVoxelChunks",
      displayName: "renderedVoxelChunks",
      pluralDisplayName: "renderedVoxelChunks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoxelChunk,
    metadata: {
      apiName: "renderingHeightmapColor",
      displayName: "renderingHeightmapColor",
      pluralDisplayName: "renderingHeightmapColor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "isekaiSceneOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "isekaiSceneOntologyGovernedRecords",
      displayName: "isekaiSceneOntologyGovernedRecords",
      pluralDisplayName: "isekaiSceneOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoxelChunk,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "isekaiSceneOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "isekaiSceneOntologyDomainItems",
      displayName: "isekaiSceneOntologyDomainItems",
      pluralDisplayName: "isekaiSceneOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoxelChunk,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionStreamVoxelChunk = defineCreateObjectAction({
  objectType: objVoxelChunk,
  apiName: "stream-voxel-chunk",
  displayName: "Stream Voxel Chunk",
  description: "Initiates streaming of a voxel chunk from the omniverse substrate into the active scene.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chunkCoordinates: reqStr(),
    voxelDensity: reqDbl(),
    streamedAt: reqTs(),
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
  description: "Advances the DEC field simulation by one tick, updating scalar values and edge couplings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fieldType: reqStr(),
    scalarValue: reqDbl(),
    tickCount: reqInt(),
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
  description: "Procedurally generates a new scene definition from heightmap color data and voxel parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sceneName: reqStr(),
    generationSeed: reqInt(),
    generatedAt: reqTs(),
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
  description: "Pushes the current configuration state to the Omniverse/PhysX/USD facade.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    configVersion: reqStr(),
    syncedAt: reqTs(),
    physXenabled: reqBool(),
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
  description: "Executes a playtest iteration against the current scene definition and records vision scores.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iterationNumber: reqInt(),
    visionScore: reqDbl(),
    executedAt: reqTs(),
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
  description: "Sets the specified heightmap color entry as the active palette selection for rendering.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    paletteIndex: reqInt(),
    elevationValue: reqDbl(),
    colorHex: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

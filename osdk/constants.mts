export const REPO_FULL_NAME = "cloud-itonami/app-itonami-isekai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-isekai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isekaisceneontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIsekai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Isekai Scene Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the portable computational kernels, voxel world state, DEC field simulation, and playtest instrumentation of the kami-app-isekai scene application." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isekai-scene-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VoxelChunk": "entityId",
  "DecField": "entityId",
  "SceneDefinition": "entityId",
  "PlaytestIteration": "entityId",
  "HeightmapColor": "entityId",
  "OmniverseConfig": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "stream-voxel-chunk": {
    "objectType": "VoxelChunk",
    "primaryKey": "entityId"
  },
  "tick-dec-field": {
    "objectType": "DecField",
    "primaryKey": "entityId"
  },
  "generate-scene-definition": {
    "objectType": "SceneDefinition",
    "primaryKey": "entityId"
  },
  "run-playtest-iteration": {
    "objectType": "PlaytestIteration",
    "primaryKey": "entityId"
  },
  "activate-heightmap-color": {
    "objectType": "HeightmapColor",
    "primaryKey": "entityId"
  },
  "sync-omniverse-config": {
    "objectType": "OmniverseConfig",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

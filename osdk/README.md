<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-isekai — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-isekai-v1`
- **Display Name**: Isekai Scene Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `isekaiSceneOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `isekaiSceneOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `VoxelChunk` (PK: `entityId`) — A spatial chunk of the voxel world grid streamed from the omniverse substrate.
- `DecField` (PK: `entityId`) — A discrete element continuum field (heat, moisture, wind, or EM) coupled to voxel state.
- `HeightmapColor` (PK: `entityId`) — Terrain heightmap with associated color palette data for scene rendering.
- `SceneDefinition` (PK: `entityId`) — A declarative scene specification consumed by the omniverse renderer.
- `OmniverseConfig` (PK: `entityId`) — Synchronized configuration state for the Omniverse/PhysX/USD facade.
- `PlaytestIteration` (PK: `entityId`) — A tracked iteration of playtesting with vision-score and tuning results.

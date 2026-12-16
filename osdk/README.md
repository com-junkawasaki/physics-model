<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/physics-model — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-physics-model-v1`
- **Display Name**: Relational Resonance Physics Model
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `physicsModelToRepositoryAnchor` -> `gov.RepositoryAnchor`, `physicsModelToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FormalTheorem` (PK: `entityId`) — A Lean 4 theorem or lemma proven within the physics-model repository, representing a checked mathematical result.
- `PhysicalAxiom` (PK: `entityId`) — A foundational physical axiom or postulate assumed in the relational resonance model, such as background-free relationalism or coarse-graining.
- `ResonantMode` (PK: `entityId`) — A stable or resonant reproducible mode characterized by the damping parameter Gamma, distinguishing Gamma=0 stable modes from Gamma>0 resonant modes.
- `RelationGraph` (PK: `entityId`) — A non-embedded labelled relation graph used in the coarse-graining framework, representing relational structure between physical entities.
- `OpenObligation` (PK: `entityId`) — An open physical obligation explicitly listed as not derived by the current axioms, such as deriving GR, the Standard Model, or the Born rule.
- `GaugeRecord` (PK: `entityId`) — An Inc-RQM gauge-invariant relative record reused from the Inc-RQM project, encoding relational measurement outcomes.

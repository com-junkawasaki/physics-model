export const REPO_FULL_NAME = "com-junkawasaki/physics-model" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-physics-model-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.physicsmodel" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiPhysicsModel" as const;
export const ONTOLOGY_DISPLAY_NAME = "Relational Resonance Physics Model" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a Lean 4 formalization of a relational resonance physics model covering constraint-selected states, coarse-grained relation graphs, resonant modes, and open physical obligations." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "physicsModelToRepositoryAnchor",
    "fromObject": "FormalTheorem",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "physicsModelToCanonicalParent",
    "fromObject": "FormalTheorem",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/physics-model-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FormalTheorem": "entityId",
  "PhysicalAxiom": "entityId",
  "ResonantMode": "entityId",
  "RelationGraph": "entityId",
  "OpenObligation": "entityId",
  "GaugeRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-theorem": {
    "objectType": "FormalTheorem",
    "primaryKey": "entityId"
  },
  "classify-resonant-mode": {
    "objectType": "ResonantMode",
    "primaryKey": "entityId"
  },
  "register-open-obligation": {
    "objectType": "OpenObligation",
    "primaryKey": "entityId"
  },
  "coarse-grain-graph": {
    "objectType": "RelationGraph",
    "primaryKey": "entityId"
  },
  "apply-cell-gluing": {
    "objectType": "GaugeRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

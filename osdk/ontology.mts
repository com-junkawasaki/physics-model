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

export const objFormalTheorem = defineObject({
  apiName: "FormalTheorem",
  displayName: "Formal Theorem",
  pluralDisplayName: "Formal Theorems",
  description: "A Lean 4 theorem or lemma proven within the physics-model repository, representing a checked mathematical result.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    theoremName: str(),
    sourceFile: str(),
    isProven: bool(),
    proofComplexity: int(),
    lastVerifiedAt: ts(),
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

export const objPhysicalAxiom = defineObject({
  apiName: "PhysicalAxiom",
  displayName: "Physical Axiom",
  pluralDisplayName: "Physical Axioms",
  description: "A foundational physical axiom or postulate assumed in the relational resonance model, such as background-free relationalism or coarse-graining.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    axiomName: str(),
    axiomCategory: str(),
    isBackgroundFree: bool(),
    dependencyCount: int(),
    formulationDate: ts(),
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

export const objResonantMode = defineObject({
  apiName: "ResonantMode",
  displayName: "Resonant Mode",
  pluralDisplayName: "Resonant Modes",
  description: "A stable or resonant reproducible mode characterized by the damping parameter Gamma, distinguishing Gamma=0 stable modes from Gamma>0 resonant modes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modeLabel: str(),
    gammaValue: dbl(),
    isStable: bool(),
    poleImaginaryPart: dbl(),
    reproducibilityScore: dbl(),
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

export const objRelationGraph = defineObject({
  apiName: "RelationGraph",
  displayName: "Relation Graph",
  pluralDisplayName: "Relation Graphs",
  description: "A non-embedded labelled relation graph used in the coarse-graining framework, representing relational structure between physical entities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graphLabel: str(),
    nodeCount: int(),
    edgeCount: int(),
    isCoarseGrained: bool(),
    lastModifiedAt: ts(),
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

export const objOpenObligation = defineObject({
  apiName: "OpenObligation",
  displayName: "Open Physical Obligation",
  pluralDisplayName: "Open Physical Obligations",
  description: "An open physical obligation explicitly listed as not derived by the current axioms, such as deriving GR, the Standard Model, or the Born rule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationName: str(),
    obligationCategory: str(),
    isResolved: bool(),
    relatedAxiomCount: int(),
    registeredAt: ts(),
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

export const objGaugeRecord = defineObject({
  apiName: "GaugeRecord",
  displayName: "Gauge Record",
  pluralDisplayName: "Gauge Records",
  description: "An Inc-RQM gauge-invariant relative record reused from the Inc-RQM project, encoding relational measurement outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordLabel: str(),
    isGaugeInvariant: bool(),
    clockGaugeOffset: dbl(),
    cellGluingApplied: bool(),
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

export const linkProvesAxiom = defineLink({
  apiName: "provesAxiom",
  one: {
    object: objFormalTheorem,
    metadata: {
      apiName: "provenAxioms",
      displayName: "provenAxioms",
      pluralDisplayName: "provenAxioms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicalAxiom,
    metadata: {
      apiName: "supportingTheorems",
      displayName: "supportingTheorems",
      pluralDisplayName: "supportingTheorems",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExhibitsResonantMode = defineLink({
  apiName: "exhibitsResonantMode",
  one: {
    object: objRelationGraph,
    metadata: {
      apiName: "exhibitedModes",
      displayName: "exhibitedModes",
      pluralDisplayName: "exhibitedModes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResonantMode,
    metadata: {
      apiName: "supportingGraphs",
      displayName: "supportingGraphs",
      pluralDisplayName: "supportingGraphs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConstrainsObligation = defineLink({
  apiName: "constrainsObligation",
  one: {
    object: objPhysicalAxiom,
    metadata: {
      apiName: "constrainedObligations",
      displayName: "constrainedObligations",
      pluralDisplayName: "constrainedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOpenObligation,
    metadata: {
      apiName: "constrainingAxioms",
      displayName: "constrainingAxioms",
      pluralDisplayName: "constrainingAxioms",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEncodesGaugeRecord = defineLink({
  apiName: "encodesGaugeRecord",
  one: {
    object: objFormalTheorem,
    metadata: {
      apiName: "encodedRecords",
      displayName: "encodedRecords",
      pluralDisplayName: "encodedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGaugeRecord,
    metadata: {
      apiName: "encodingTheorems",
      displayName: "encodingTheorems",
      pluralDisplayName: "encodingTheorems",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidatesMode = defineLink({
  apiName: "validatesMode",
  one: {
    object: objGaugeRecord,
    metadata: {
      apiName: "validatedModes",
      displayName: "validatedModes",
      pluralDisplayName: "validatedModes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResonantMode,
    metadata: {
      apiName: "validatingRecords",
      displayName: "validatingRecords",
      pluralDisplayName: "validatingRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "physicsModelToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "physicsModelGovernedRecords",
      displayName: "physicsModelGovernedRecords",
      pluralDisplayName: "physicsModelGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormalTheorem,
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
  apiName: "physicsModelToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "physicsModelDomainItems",
      displayName: "physicsModelDomainItems",
      pluralDisplayName: "physicsModelDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormalTheorem,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionVerifyTheorem = defineCreateObjectAction({
  objectType: objFormalTheorem,
  apiName: "verify-theorem",
  displayName: "Verify Theorem",
  description: "Re-run Lean 4 verification on a formal theorem and update its isProven status and lastVerifiedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    theoremName: reqStr(),
    sourceFile: reqStr(),
    isProven: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyResonantMode = defineCreateObjectAction({
  objectType: objResonantMode,
  apiName: "classify-resonant-mode",
  displayName: "Classify Resonant Mode",
  description: "Recompute the stability classification (Gamma=0 stable vs Gamma>0 resonant) and update poleImaginaryPart and reproducibilityScore.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modeLabel: reqStr(),
    gammaValue: reqDbl(),
    isStable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOpenObligation = defineCreateObjectAction({
  objectType: objOpenObligation,
  apiName: "register-open-obligation",
  displayName: "Register Open Obligation",
  description: "Register a new open physical obligation that the current axioms do not derive, linking it to relevant axioms.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationName: reqStr(),
    obligationCategory: reqStr(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoarseGrainGraph = defineCreateObjectAction({
  objectType: objRelationGraph,
  apiName: "coarse-grain-graph",
  displayName: "Coarse-Grain Relation Graph",
  description: "Apply sound coarse graining to a relation graph, updating isCoarseGrained and edge/node counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    graphLabel: reqStr(),
    nodeCount: reqInt(),
    edgeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyCellGluing = defineCreateObjectAction({
  objectType: objGaugeRecord,
  apiName: "apply-cell-gluing",
  displayName: "Apply Cell Gluing Cancellation",
  description: "Apply Inc cell-gluing cancellation to a gauge record and update cellGluingApplied status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordLabel: reqStr(),
    isGaugeInvariant: reqBool(),
    clockGaugeOffset: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

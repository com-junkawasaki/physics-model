import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyResonantMode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    gammaValue: {
      displayName: 'GammaValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isStable: {
      displayName: 'IsStable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    modeLabel: {
      displayName: 'ModeLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    poleImaginaryPart: {
      displayName: 'PoleImaginaryPart';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reproducibilityScore: {
      displayName: 'ReproducibilityScore';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Recompute the stability classification (Gamma=0 stable vs Gamma>0 resonant) and update poleImaginaryPart and reproducibilityScore.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gammaValue: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStable: ActionParam.PrimitiveType<'boolean'>;

    readonly modeLabel: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly poleImaginaryPart?: ActionParam.PrimitiveType<'double'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reproducibilityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recompute the stability classification (Gamma=0 stable vs Gamma>0 resonant) and update poleImaginaryPart and reproducibilityScore.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyResonantMode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyResonantMode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recompute the stability classification (Gamma=0 stable vs Gamma>0 resonant) and update poleImaginaryPart and reproducibilityScore.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} gammaValue
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isStable
 * @param {ActionParam.PrimitiveType<"string">} modeLabel
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} [poleImaginaryPart]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [reproducibilityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyResonantMode extends ActionDefinition<classifyResonantMode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyResonantMode';
    description: 'Recompute the stability classification (Gamma=0 stable vs Gamma>0 resonant) and update poleImaginaryPart and reproducibilityScore.';
    displayName: 'Classify Resonant Mode';
    modifiedEntities: {
      ResonantMode: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyResonantMode.ParamsDefinition;
    rid: 'ri.action.classify-resonant-mode';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-resonant-mode';

    signatures: classifyResonantMode.Signatures;
  };
  apiName: 'classifyResonantMode';
  type: 'action';
  unsanitizedApiName: 'classify-resonant-mode';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyResonantMode: classifyResonantMode = {
  apiName: 'classifyResonantMode',
  type: 'action',
  unsanitizedApiName: 'classify-resonant-mode',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyCellGluing {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cellGluingApplied: {
      displayName: 'CellGluingApplied';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    clockGaugeOffset: {
      displayName: 'ClockGaugeOffset';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isGaugeInvariant: {
      displayName: 'IsGaugeInvariant';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordLabel: {
      displayName: 'RecordLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Apply Inc cell-gluing cancellation to a gauge record and update cellGluingApplied status.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cellGluingApplied?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly clockGaugeOffset: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGaugeInvariant: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordLabel: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply Inc cell-gluing cancellation to a gauge record and update cellGluingApplied status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyCellGluing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyCellGluing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Apply Inc cell-gluing cancellation to a gauge record and update cellGluingApplied status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"boolean">} [cellGluingApplied]
 * @param {ActionParam.PrimitiveType<"double">} clockGaugeOffset
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isGaugeInvariant
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} recordLabel
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface applyCellGluing extends ActionDefinition<applyCellGluing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyCellGluing';
    description: 'Apply Inc cell-gluing cancellation to a gauge record and update cellGluingApplied status.';
    displayName: 'Apply Cell Gluing Cancellation';
    modifiedEntities: {
      GaugeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: applyCellGluing.ParamsDefinition;
    rid: 'ri.action.apply-cell-gluing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-cell-gluing';

    signatures: applyCellGluing.Signatures;
  };
  apiName: 'applyCellGluing';
  type: 'action';
  unsanitizedApiName: 'apply-cell-gluing';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyCellGluing: applyCellGluing = {
  apiName: 'applyCellGluing',
  type: 'action',
  unsanitizedApiName: 'apply-cell-gluing',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyExportItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capabilityThreshold: {
      displayName: 'CapabilityThreshold';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    classificationCode: {
      displayName: 'ClassificationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    classifiedAt: {
      displayName: 'ClassifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isMilitaryEndUse: {
      displayName: 'IsMilitaryEndUse';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    reviewStatus: {
      displayName: 'ReviewStatus';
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
   * Apply export-control classification to a machinery item.
   */
  export interface Params {
    readonly capabilityThreshold: ActionParam.PrimitiveType<'double'>;

    readonly classificationCode: ActionParam.PrimitiveType<'string'>;

    readonly classifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMilitaryEndUse: ActionParam.PrimitiveType<'boolean'>;

    readonly reviewStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply export-control classification to a machinery item.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyExportItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyExportItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Apply export-control classification to a machinery item.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} capabilityThreshold
 * @param {ActionParam.PrimitiveType<"string">} classificationCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [classifiedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isMilitaryEndUse
 * @param {ActionParam.PrimitiveType<"string">} [reviewStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyExportItem extends ActionDefinition<classifyExportItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyExportItem';
    description: 'Apply export-control classification to a machinery item.';
    displayName: 'Classify Export Item';
    modifiedEntities: {
      ExportClassification: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyExportItem.ParamsDefinition;
    rid: 'ri.action.classify-export-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-export-item';

    signatures: classifyExportItem.Signatures;
  };
  apiName: 'classifyExportItem';
  type: 'action';
  unsanitizedApiName: 'classify-export-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyExportItem: classifyExportItem = {
  apiName: 'classifyExportItem',
  type: 'action',
  unsanitizedApiName: 'classify-export-item',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchMachinery {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isDelivered: {
      displayName: 'IsDelivered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shippedAt: {
      displayName: 'ShippedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    trackingNumber: {
      displayName: 'TrackingNumber';
      multiplicity: false;
      nullable: false;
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
    warehouseCode: {
      displayName: 'WarehouseCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    weightKg: {
      displayName: 'WeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Record physical dispatch of machinery to a counterparty.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDelivered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shippedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly trackingNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly warehouseCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly weightKg: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record physical dispatch of machinery to a counterparty.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchMachinery.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchMachinery.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record physical dispatch of machinery to a counterparty.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelivered]
 * @param {ActionParam.PrimitiveType<"timestamp">} shippedAt
 * @param {ActionParam.PrimitiveType<"string">} trackingNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [warehouseCode]
 * @param {ActionParam.PrimitiveType<"double">} weightKg
 */
export interface dispatchMachinery extends ActionDefinition<dispatchMachinery.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchMachinery';
    description: 'Record physical dispatch of machinery to a counterparty.';
    displayName: 'Dispatch Machinery';
    modifiedEntities: {
      DispatchRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchMachinery.ParamsDefinition;
    rid: 'ri.action.dispatch-machinery';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-machinery';

    signatures: dispatchMachinery.Signatures;
  };
  apiName: 'dispatchMachinery';
  type: 'action';
  unsanitizedApiName: 'dispatch-machinery';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchMachinery: dispatchMachinery = {
  apiName: 'dispatchMachinery',
  type: 'action',
  unsanitizedApiName: 'dispatch-machinery',
  osdkMetadata: $osdkMetadata,
};

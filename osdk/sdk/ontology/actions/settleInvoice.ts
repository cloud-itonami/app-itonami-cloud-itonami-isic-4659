import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleInvoice {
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
    invoiceNumber: {
      displayName: 'InvoiceNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFullyPaid: {
      displayName: 'IsFullyPaid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    paymentMethod: {
      displayName: 'PaymentMethod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    settledAmount: {
      displayName: 'SettledAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Record financial settlement against an invoice.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invoiceNumber: ActionParam.PrimitiveType<'string'>;

    readonly isFullyPaid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly paymentMethod?: ActionParam.PrimitiveType<'string'> | null;

    readonly settledAmount: ActionParam.PrimitiveType<'double'>;

    readonly settledAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record financial settlement against an invoice.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleInvoice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleInvoice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record financial settlement against an invoice.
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
 * @param {ActionParam.PrimitiveType<"string">} invoiceNumber
 * @param {ActionParam.PrimitiveType<"boolean">} [isFullyPaid]
 * @param {ActionParam.PrimitiveType<"string">} [paymentMethod]
 * @param {ActionParam.PrimitiveType<"double">} settledAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} settledAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleInvoice extends ActionDefinition<settleInvoice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleInvoice';
    description: 'Record financial settlement against an invoice.';
    displayName: 'Settle Invoice';
    modifiedEntities: {
      InvoiceSettlement: {
        created: true;
        modified: false;
      };
    };
    parameters: settleInvoice.ParamsDefinition;
    rid: 'ri.action.settle-invoice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-invoice';

    signatures: settleInvoice.Signatures;
  };
  apiName: 'settleInvoice';
  type: 'action';
  unsanitizedApiName: 'settle-invoice';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleInvoice: settleInvoice = {
  apiName: 'settleInvoice',
  type: 'action',
  unsanitizedApiName: 'settle-invoice',
  osdkMetadata: $osdkMetadata,
};

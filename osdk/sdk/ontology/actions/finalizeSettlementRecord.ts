import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeSettlementRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    courierPayout: {
      displayName: 'CourierPayout';
      multiplicity: false;
      nullable: true;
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
    grossAmount: {
      displayName: 'GrossAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    platformFee: {
      displayName: 'PlatformFee';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    settlementReference: {
      displayName: 'SettlementReference';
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
  };

  /**
   * Reconcile and finalize a settlement record by computing courier payout, platform fee, and gross amount, then lock the record for audit.
   */
  export interface Params {
    readonly courierPayout?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grossAmount: ActionParam.PrimitiveType<'double'>;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly platformFee?: ActionParam.PrimitiveType<'double'> | null;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly settlementReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reconcile and finalize a settlement record by computing courier payout, platform fee, and gross amount, then lock the record for audit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeSettlementRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeSettlementRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reconcile and finalize a settlement record by computing courier payout, platform fee, and gross amount, then lock the record for audit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [courierPayout]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} grossAmount
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"double">} [platformFee]
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"string">} settlementReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeSettlementRecord extends ActionDefinition<finalizeSettlementRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeSettlementRecord';
    description: 'Reconcile and finalize a settlement record by computing courier payout, platform fee, and gross amount, then lock the record for audit.';
    displayName: 'Finalize Settlement Record';
    modifiedEntities: {
      SettlementRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeSettlementRecord.ParamsDefinition;
    rid: 'ri.action.finalize-settlement-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-settlement-record';

    signatures: finalizeSettlementRecord.Signatures;
  };
  apiName: 'finalizeSettlementRecord';
  type: 'action';
  unsanitizedApiName: 'finalize-settlement-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeSettlementRecord: finalizeSettlementRecord = {
  apiName: 'finalizeSettlementRecord',
  type: 'action',
  unsanitizedApiName: 'finalize-settlement-record',
  osdkMetadata: $osdkMetadata,
};

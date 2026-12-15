import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordDeliveryOutcome {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedCourierId: {
      displayName: 'AssignedCourierId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deliveredAt: {
      displayName: 'DeliveredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: true;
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
    isException: {
      displayName: 'IsException';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
  };

  /**
   * Update a courier operation with delivery confirmation or exception status, capture proof-of-delivery timestamp, and trigger settlement generation.
   */
  export interface Params {
    readonly assignedCourierId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase: ActionParam.PrimitiveType<'string'>;

    readonly deliveredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isException?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly trackingNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update a courier operation with delivery confirmation or exception status, capture proof-of-delivery timestamp, and trigger settlement generation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordDeliveryOutcome.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordDeliveryOutcome.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update a courier operation with delivery confirmation or exception status, capture proof-of-delivery timestamp, and trigger settlement generation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignedCourierId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentPhase
 * @param {ActionParam.PrimitiveType<"timestamp">} [deliveredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isException]
 * @param {ActionParam.PrimitiveType<"string">} trackingNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordDeliveryOutcome extends ActionDefinition<recordDeliveryOutcome.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordDeliveryOutcome';
    description: 'Update a courier operation with delivery confirmation or exception status, capture proof-of-delivery timestamp, and trigger settlement generation.';
    displayName: 'Record Delivery Outcome';
    modifiedEntities: {
      CourierOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: recordDeliveryOutcome.ParamsDefinition;
    rid: 'ri.action.record-delivery-outcome';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-delivery-outcome';

    signatures: recordDeliveryOutcome.Signatures;
  };
  apiName: 'recordDeliveryOutcome';
  type: 'action';
  unsanitizedApiName: 'record-delivery-outcome';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordDeliveryOutcome: recordDeliveryOutcome = {
  apiName: 'recordDeliveryOutcome',
  type: 'action',
  unsanitizedApiName: 'record-delivery-outcome',
  osdkMetadata: $osdkMetadata,
};

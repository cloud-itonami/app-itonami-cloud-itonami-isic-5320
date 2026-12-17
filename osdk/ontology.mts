import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objMerchantStore = defineObject({
  apiName: "MerchantStore",
  displayName: "Merchant Store",
  pluralDisplayName: "Merchant Stores",
  description: "A local merchant participating in the community courier network, with pickup availability and opening-hours data sourced from the omise capability library.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storeName: str(),
    jurisdictionCode: str(),
    openingHoursJson: str(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryOrder = defineObject({
  apiName: "DeliveryOrder",
  displayName: "Delivery Order",
  pluralDisplayName: "Delivery Orders",
  description: "An order lifecycle record originating from a merchant store, managed through the okaimono capability library, tracking dispatchability and fulfillment state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderReference: str(),
    originStoreId: str(),
    destinationAddress: str(),
    isDispatchable: bool(),
    placedAt: ts(),
    estimatedWeightKg: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCourierOperation = defineObject({
  apiName: "CourierOperation",
  displayName: "Courier Operation",
  pluralDisplayName: "Courier Operations",
  description: "A dispatch operation record managed by the CourierOps-LLM superstep loop, tracking courier assignment, route phase, and delivery outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackingNumber: str(),
    assignedCourierId: str(),
    currentPhase: str(),
    dispatchedAt: ts(),
    deliveredAt: ts(),
    isException: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "A per-jurisdiction parcel-liability-disclosure regulatory assessment record evaluated by the Courier Governor for a given jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    assessmentDate: ts(),
    complianceStatus: str(),
    disclosureRequired: bool(),
    riskScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementRecord = defineObject({
  apiName: "SettlementRecord",
  displayName: "Settlement Record",
  pluralDisplayName: "Settlement Records",
  description: "A delivery settlement record capturing financial reconciliation between merchant, courier, and platform for a completed delivery operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementReference: str(),
    operationId: str(),
    grossAmount: dbl(),
    courierPayout: dbl(),
    platformFee: dbl(),
    settledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail entry recording state transitions, governance decisions, and regulatory checkpoints within the courier operation lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entrySequence: int(),
    eventType: str(),
    actorIdentity: str(),
    occurredAt: ts(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStoreOriginatesOrder = defineLink({
  apiName: "storeOriginatesOrder",
  one: {
    object: objMerchantStore,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryOrder,
    metadata: {
      apiName: "originStore",
      displayName: "originStore",
      pluralDisplayName: "originStore",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderDispatchesOperation = defineLink({
  apiName: "orderDispatchesOperation",
  one: {
    object: objDeliveryOrder,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCourierOperation,
    metadata: {
      apiName: "sourceOrder",
      displayName: "sourceOrder",
      pluralDisplayName: "sourceOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperationSettlesRecord = defineLink({
  apiName: "operationSettlesRecord",
  one: {
    object: objCourierOperation,
    metadata: {
      apiName: "settlements",
      displayName: "settlements",
      pluralDisplayName: "settlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementRecord,
    metadata: {
      apiName: "settledOperation",
      displayName: "settledOperation",
      pluralDisplayName: "settledOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionAssessesRegulation = defineLink({
  apiName: "jurisdictionAssessesRegulation",
  one: {
    object: objMerchantStore,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "assessedStore",
      displayName: "assessedStore",
      pluralDisplayName: "assessedStore",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperationGeneratesAuditEntry = defineLink({
  apiName: "operationGeneratesAuditEntry",
  one: {
    object: objCourierOperation,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedOperation",
      displayName: "auditedOperation",
      pluralDisplayName: "auditedOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMerchantStore = defineCreateObjectAction({
  objectType: objMerchantStore,
  apiName: "register-merchant-store",
  displayName: "Register Merchant Store",
  description: "Onboard a new local merchant store into the community courier network, validating jurisdiction code and initializing opening-hours data from the omise capability library.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    storeName: reqStr(),
    jurisdictionCode: reqStr(),
    openingHoursJson: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchDeliveryOrder = defineCreateObjectAction({
  objectType: objCourierOperation,
  apiName: "dispatch-delivery-order",
  displayName: "Dispatch Delivery Order",
  description: "Create a new courier operation from a dispatchable delivery order, assign a courier, generate a tracking number, and transition the operation to the intake phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingNumber: reqStr(),
    assignedCourierId: reqStr(),
    currentPhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDeliveryOutcome = defineCreateObjectAction({
  objectType: objCourierOperation,
  apiName: "record-delivery-outcome",
  displayName: "Record Delivery Outcome",
  description: "Update a courier operation with delivery confirmation or exception status, capture proof-of-delivery timestamp, and trigger settlement generation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingNumber: reqStr(),
    assignedCourierId: reqStr(),
    currentPhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "evaluate-regulatory-assessment",
  displayName: "Evaluate Regulatory Assessment",
  description: "Run the Courier Governor's per-jurisdiction parcel-liability-disclosure assessment, computing compliance status and risk score for the specified jurisdiction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    assessmentDate: reqTs(),
    complianceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeSettlementRecord = defineCreateObjectAction({
  objectType: objSettlementRecord,
  apiName: "finalize-settlement-record",
  displayName: "Finalize Settlement Record",
  description: "Reconcile and finalize a settlement record by computing courier payout, platform fee, and gross amount, then lock the record for audit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settlementReference: reqStr(),
    operationId: reqStr(),
    grossAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable audit entry to the ledger capturing a state transition, governance decision, or regulatory checkpoint with payload integrity hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entrySequence: reqInt(),
    eventType: reqStr(),
    actorIdentity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

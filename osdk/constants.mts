export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5320" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-532-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitylastmilecourier" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5320" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Last-Mile Courier Operations" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.5 5320 community last-mile courier delivery intake, per-jurisdiction regulatory assessment, dispatch, and settlement across a local merchant network." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-last-mile-courier-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MerchantStore": "entityId",
  "DeliveryOrder": "entityId",
  "CourierOperation": "entityId",
  "RegulatoryAssessment": "entityId",
  "SettlementRecord": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-merchant-store": {
    "objectType": "MerchantStore",
    "primaryKey": "entityId"
  },
  "dispatch-delivery-order": {
    "objectType": "CourierOperation",
    "primaryKey": "entityId"
  },
  "record-delivery-outcome": {
    "objectType": "CourierOperation",
    "primaryKey": "entityId"
  },
  "evaluate-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "finalize-settlement-record": {
    "objectType": "SettlementRecord",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

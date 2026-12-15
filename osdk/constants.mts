export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4763" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-476-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sportsretailops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4763" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sporting Goods Retail Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4763 sporting-equipment specialty retail operations covering inventory, fitting, supply coordination, and safety governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sports-retail-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RetailTransaction": "entityId",
  "InventoryItem": "entityId",
  "FittingSession": "entityId",
  "SupplyOrder": "entityId",
  "FloorStaffAssignment": "entityId",
  "SafetyConcern": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-retail-transaction": {
    "objectType": "RetailTransaction",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "assign-floor-staff": {
    "objectType": "FloorStaffAssignment",
    "primaryKey": "entityId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

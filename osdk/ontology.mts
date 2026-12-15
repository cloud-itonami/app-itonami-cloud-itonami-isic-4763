import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4763 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRetailTransaction = defineObject({
  apiName: "RetailTransaction",
  displayName: "Retail Transaction",
  pluralDisplayName: "Retail Transactions",
  description: "A sale, return, or exchange event logged at the point of sale in a sporting-equipment specialty store.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionType: str(),
    totalAmount: dbl(),
    occurredAt: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInventoryItem = defineObject({
  apiName: "InventoryItem",
  displayName: "Inventory Item",
  pluralDisplayName: "Inventory Items",
  description: "A sporting-equipment SKU tracked in the store's stock ledger with quantity and safety status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skuCode: str(),
    quantityOnHand: int(),
    unitPrice: dbl(),
    hasSafetyFlag: bool(),
    lastRestockedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFittingSession = defineObject({
  apiName: "FittingSession",
  displayName: "Fitting Session",
  pluralDisplayName: "Fitting Sessions",
  description: "An in-store equipment fitting appointment linking a customer to a specific product trial.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionDate: ts(),
    durationMinutes: int(),
    isCompleted: bool(),
    fittingOutcome: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A purchase order placed with a registered sporting-equipment vendor for inventory replenishment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vendorName: str(),
    orderDate: ts(),
    estimatedDeliveryDate: ts(),
    totalCost: dbl(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFloorStaffAssignment = defineObject({
  apiName: "FloorStaffAssignment",
  displayName: "Floor Staff Assignment",
  pluralDisplayName: "Floor Staff Assignments",
  description: "A scheduling record assigning a staff member to a shift on the store floor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    staffName: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    isOnDuty: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged product-safety issue raised by staff or customers regarding sporting equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernDescription: str(),
    severityLevel: int(),
    reportedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTransactionContainsItem = defineLink({
  apiName: "transactionContainsItem",
  one: {
    object: objRetailTransaction,
    metadata: {
      apiName: "itemsInTransaction",
      displayName: "itemsInTransaction",
      pluralDisplayName: "itemsInTransaction",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryItem,
    metadata: {
      apiName: "transactionsForItem",
      displayName: "transactionsForItem",
      pluralDisplayName: "transactionsForItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFittingSessionForItem = defineLink({
  apiName: "fittingSessionForItem",
  one: {
    object: objFittingSession,
    metadata: {
      apiName: "itemsFitted",
      displayName: "itemsFitted",
      pluralDisplayName: "itemsFitted",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryItem,
    metadata: {
      apiName: "fittingSessionsForItem",
      displayName: "fittingSessionsForItem",
      pluralDisplayName: "fittingSessionsForItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderForItem = defineLink({
  apiName: "supplyOrderForItem",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "itemsOrdered",
      displayName: "itemsOrdered",
      pluralDisplayName: "itemsOrdered",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryItem,
    metadata: {
      apiName: "supplyOrdersForItem",
      displayName: "supplyOrdersForItem",
      pluralDisplayName: "supplyOrdersForItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStaffAssignmentCoversTransaction = defineLink({
  apiName: "staffAssignmentCoversTransaction",
  one: {
    object: objFloorStaffAssignment,
    metadata: {
      apiName: "transactionsCovered",
      displayName: "transactionsCovered",
      pluralDisplayName: "transactionsCovered",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRetailTransaction,
    metadata: {
      apiName: "assignmentsCoveringTransaction",
      displayName: "assignmentsCoveringTransaction",
      pluralDisplayName: "assignmentsCoveringTransaction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyConcernForItem = defineLink({
  apiName: "safetyConcernForItem",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "itemsFlagged",
      displayName: "itemsFlagged",
      pluralDisplayName: "itemsFlagged",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventoryItem,
    metadata: {
      apiName: "safetyConcernsForItem",
      displayName: "safetyConcernsForItem",
      pluralDisplayName: "safetyConcernsForItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogRetailTransaction = defineCreateObjectAction({
  objectType: objRetailTransaction,
  apiName: "log-retail-transaction",
  displayName: "Log Retail Transaction",
  description: "Record a new sale, return, or exchange event in the store's transaction ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionType: reqStr(),
    totalAmount: reqDbl(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raise a product-safety concern against a sporting-equipment item for review and potential recall.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernDescription: reqStr(),
    severityLevel: reqInt(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Create a new purchase order to a registered vendor for inventory replenishment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vendorName: reqStr(),
    orderDate: reqTs(),
    estimatedDeliveryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignFloorStaff = defineCreateObjectAction({
  objectType: objFloorStaffAssignment,
  apiName: "assign-floor-staff",
  displayName: "Assign Floor Staff",
  description: "Schedule a staff member to a shift on the store floor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    staffName: reqStr(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "resolve-safety-concern",
  displayName: "Resolve Safety Concern",
  description: "Mark a previously flagged safety concern as resolved after corrective action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernDescription: reqStr(),
    severityLevel: reqInt(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

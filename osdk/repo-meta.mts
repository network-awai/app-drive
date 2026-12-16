// Repository-management ontology for network-awai/app-hozon, kept apart from the
// user ontology (ontology.mts) so the user ontology only describes user data.
// Compiled to repo-meta.ontology.json under the "repometa" namespace; not part
// of the generated user SDK.
import { defineObject } from "@osdk/maker";
import { bool, int, str, ts } from "./maker-helpers.mts";

export const objTrustReceipt = defineObject({
  apiName: "TrustReceipt",
  displayName: "Trust Receipt",
  pluralDisplayName: "Trust Receipts",
  description: "A cryptographic receipt verifying that a device host has been validated and authorized to receive or deliver encrypted files.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  properties: {
    entityId: str(),
    receiptDigest: str(),
    issuedTimestamp: ts(),
    expiryTimestamp: ts(),
    isVerified: bool(),
    trustLevel: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryPipeline = defineObject({
  apiName: "DeliveryPipeline",
  displayName: "Delivery Pipeline",
  pluralDisplayName: "Delivery Pipelines",
  description: "An orchestration record tracking the end-to-end delivery of an encrypted file from source to destination device host.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  properties: {
    entityId: str(),
    pipelineStatus: str(),
    initiatedTimestamp: ts(),
    completedTimestamp: ts(),
    retryCount: int(),
    isEgressPermitted: bool(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBotProfile = defineObject({
  apiName: "BotProfile",
  displayName: "Bot Profile",
  pluralDisplayName: "Bot Profiles",
  description: "An autonomous agent profile that can initiate drive operations, manage sync snapshots, and enforce trust policies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  properties: {
    entityId: str(),
    botName: str(),
    soulDigest: str(),
    activationTimestamp: ts(),
    isActive: bool(),
    cronIntervalSeconds: int(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});


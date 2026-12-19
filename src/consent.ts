// Drive sharing stays inside the canonical kotoba-client-runtime broker. The
// app supplies only the operation declaration and the approved browser-action
// handler. The runtime owns the trusted consent dialog and its one-time arm.
import {
  createClientConsentHost,
  createClientOperationBroker,
  type ClientOperationBroker,
} from "../vendor/awai-ui/kotoba-client-runtime.js";

export const SHARE_SELECTOR = Object.freeze({
  capability: "awai.hozon.share",
  service: "user-selected-recipient",
  operation: "share-drive-object",
});

export const UNSHARE_SELECTOR = Object.freeze({
  capability: "awai.hozon.unshare",
  service: "user-selected-recipient",
  operation: "unshare-drive-object",
});

export function shareOperation() {
  return Object.freeze({
    ...SHARE_SELECTOR,
    consent: "each-operation",
    "data-categories": Object.freeze(["drive-permission"]),
    endpoint: Object.freeze({ "browser-action": "share", recipient: "user-selected-app" }),
    disclosure: Object.freeze({
      recipient: "利用者がこの端末で選ぶ相手",
      country: "JP",
      data: Object.freeze(["共有するファイルまたはフォルダの権限"]),
      "special-care": false,
      purpose: "選んだ相手とドライブの項目を共有する",
      frequency: "one-time",
    }),
  });
}

export function unshareOperation() {
  return Object.freeze({
    ...UNSHARE_SELECTOR,
    consent: "each-operation",
    "data-categories": Object.freeze(["drive-permission"]),
    endpoint: Object.freeze({ "browser-action": "unshare", recipient: "user-selected-app" }),
    disclosure: Object.freeze({
      recipient: "利用者がこの端末で選ぶ相手",
      country: "JP",
      data: Object.freeze(["共有をやめるファイルまたはフォルダの権限"]),
      "special-care": false,
      purpose: "選んだ相手との共有をやめる",
      frequency: "one-time",
    }),
  });
}

export function createShareBroker(onApprove: (payload: Record<string, unknown>) => Promise<unknown>, consentHost = createClientConsentHost()): ClientOperationBroker {
  const operation = shareOperation();
  const descriptor = Object.freeze({
    schema: "kotoba.app.client-runtime.v1",
    target: "browser",
    profile: "restricted-wasm-v1",
    entry: "drive.html",
    "local-state": { adapter: "memory", schema: "awai.hozon.consent.v1", version: 1 },
    workers: [],
    operations: [operation],
  });
  return createClientOperationBroker({
    runtime: descriptor,
    requestedCapabilities: [SHARE_SELECTOR.capability],
    approvedOperations: descriptor.operations,
    hostSupportedOperations: [[SHARE_SELECTOR.capability, SHARE_SELECTOR.service, SHARE_SELECTOR.operation]],
    consentHost,
    browserAdapters: {
      [SHARE_SELECTOR.service]: {
        [SHARE_SELECTOR.operation]: async ({ payload }: { payload: Record<string, unknown> }) => onApprove(payload),
      },
    },
  });
}

export async function shareThroughCanonicalConsent(payload: Record<string, unknown>, onApprove: () => Promise<unknown>) {
  const consentHost = createClientConsentHost() as { destroy(): void };
  try {
    const broker = createShareBroker(async () => {
      const result = await onApprove();
      if (result === false) throw new Error("share action was refused");
      return result;
    }, consentHost);
    const result = await broker.invoke(SHARE_SELECTOR, payload);
    return result !== false;
  } catch {
    return false;
  } finally {
    consentHost.destroy();
  }
}

export async function unshareThroughCanonicalConsent(payload: Record<string, unknown>, onApprove: () => Promise<unknown>) {
  const consentHost = createClientConsentHost() as { destroy(): void };
  try {
    const operation = unshareOperation();
    const descriptor = Object.freeze({
      schema: "kotoba.app.client-runtime.v1",
      target: "browser",
      profile: "restricted-wasm-v1",
      entry: "drive.html",
      "local-state": { adapter: "memory", schema: "awai.hozon.consent.v1", version: 1 },
      workers: [],
      operations: [operation],
    });
    const broker = createClientOperationBroker({
      runtime: descriptor,
      requestedCapabilities: [UNSHARE_SELECTOR.capability],
      approvedOperations: descriptor.operations,
      hostSupportedOperations: [[UNSHARE_SELECTOR.capability, UNSHARE_SELECTOR.service, UNSHARE_SELECTOR.operation]],
      consentHost,
      browserAdapters: {
        [UNSHARE_SELECTOR.service]: {
          [UNSHARE_SELECTOR.operation]: async ({ payload: approved }: { payload: Record<string, unknown> }) => {
            const result = await onApprove();
            if (result === false) throw new Error("unshare action was refused");
            return approved;
          },
        },
      },
    });
    const result = await broker.invoke(UNSHARE_SELECTOR, payload);
    return result !== false;
  } catch {
    return false;
  } finally {
    consentHost.destroy();
  }
}

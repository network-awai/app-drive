// Awai Shell host v1 (app-scoped local state) plus the cross-app "open this
// object" request. Opening another app goes through the Android intent
// `network.awai.intent.action.OPEN_OBJECT` sent by the native host to an
// allowlisted Awai app; the other app shows its own screen. There is no
// path, URL or command argument. Shared verbatim by app-hozon, app-fairu and
// app-shashin.
import { createHost, type AwaiShellHost } from "../../vendor/awai-shell/host.js";

/** Awai apps this app may hand an object to, by Japanese name (package network.awai.<name>). */
export const AWAI_APPS = {
  hozon: "Awai Drive",
  fairu: "ファイル",
  shashin: "写真",
  renrakusaki: "連絡先",
} as const;
export type AwaiAppName = keyof typeof AWAI_APPS;

export interface ObjectRef {
  readonly objectType: string;
  readonly primaryKey: string;
}

export type OpenResult = "opened" | "not-installed" | "unsupported" | "refused";

const OBJECT_TYPE = /^[A-Za-z][A-Za-z0-9]{0,63}$/;
const PRIMARY_KEY = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,119}$/;

export function isObjectRef(value: unknown): value is ObjectRef {
  const v = value as Partial<ObjectRef> | null;
  return typeof v?.objectType === "string" && OBJECT_TYPE.test(v.objectType) && typeof v.primaryKey === "string" && PRIMARY_KEY.test(v.primaryKey);
}

type NativeCore = { invoke(cmd: string, args?: Record<string, unknown>): Promise<unknown> };

export interface AwaiHost {
  readonly shell: AwaiShellHost;
  readonly runtime: "web" | "tauri-v3";
  initialize(): Promise<void>;
  /** Asks the other Awai app to show one of its objects. */
  openObject(app: AwaiAppName, ref: ObjectRef): Promise<OpenResult>;
  /** The object another app asked this app to show at launch, if any. */
  pendingOpen(): Promise<ObjectRef | null>;
}

export function createAwaiHost(appId: string, options: { storage?: Storage; native?: NativeCore } = {}): AwaiHost {
  const native = options.native ?? (globalThis as { __TAURI__?: { core?: NativeCore } }).__TAURI__?.core;
  const shell = createHost({ appId, storage: options.storage, native });
  return {
    shell,
    runtime: native ? "tauri-v3" : "web",
    initialize: () => shell.initialize(),
    async openObject(app, ref) {
      if (!(app in AWAI_APPS) || !isObjectRef(ref)) return "refused";
      if (!native) return "unsupported";
      try {
        const result = (await native.invoke("awai_open_object", { app, objectType: ref.objectType, primaryKey: ref.primaryKey })) as { opened?: boolean };
        return result?.opened ? "opened" : "not-installed";
      } catch {
        return "not-installed";
      }
    },
    async pendingOpen() {
      if (!native) return null;
      try {
        const value = await native.invoke("awai_pending_open");
        return isObjectRef(value) ? { objectType: value.objectType, primaryKey: value.primaryKey } : null;
      } catch {
        return null;
      }
    },
  };
}

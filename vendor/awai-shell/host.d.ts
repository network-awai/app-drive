// Types for host.js (Awai Shell common host API v1).
export declare const API: "awai.shell.host.v1";
export declare class HostError extends Error {
  code: string;
  constructor(code: string);
}
export interface AwaiShellHost {
  info(): { schema: string; appId: string; runtime: "web" | "tauri-v3"; capabilities: Readonly<Record<string, boolean>> };
  initialize(): Promise<void>;
  read(): Promise<{ schema: string; revision: number; data: unknown }>;
  write(args: { expectedRevision: number; data: unknown }): Promise<{ schema: string; revision: number; data: unknown }>;
}
export declare function createHost(options: {
  appId: string;
  storage?: Storage;
  locks?: LockManager;
  native?: { invoke(cmd: string, args?: Record<string, unknown>): Promise<unknown> } | undefined;
}): AwaiShellHost;

// Shared screen parts on the Awai UI tokens (vendor/awai-ui): app bar,
// bottom navigation, dialogs, the consent step, notices and formatting.
// Writes go through @osdk/react's useOsdkAction only.
// Shared verbatim by app-hozon, app-fairu and app-shashin.
import type { ActionDefinition } from "@osdk/client";
import { useOsdkAction } from "@osdk/react";
import { SkeletonBar } from "@osdk/react-components/primitives";
import { Button as AwaiButton, Card as AwaiCard, Field as AwaiField, Heading as AwaiHeading, Navigation as AwaiNavigation, Status as AwaiStatus, Stack as AwaiStack } from "@awai/ui/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { shareThroughCanonicalConsent, unshareThroughCanonicalConsent } from "../consent";
import { AWAI_APPS, type AwaiAppName, type AwaiHost, type ObjectRef } from "../osdk/awaiHost";

// ---------- formatting ----------

export function formatBytes(bytes: unknown): string {
  const n = Number(bytes);
  if (!Number.isFinite(n) || n < 0) return "—";
  if (n < 1000) return `${n} B`;
  const units = ["KB", "MB", "GB", "TB"];
  let v = n / 1000;
  let i = 0;
  while (v >= 1000 && i < units.length - 1) {
    v /= 1000;
    i++;
  }
  return `${v >= 100 ? Math.round(v) : v.toFixed(1)} ${units[i]}`;
}

const dateTime = new Intl.DateTimeFormat("ja-JP", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
const dateOnly = new Intl.DateTimeFormat("ja-JP", { year: "numeric", month: "long", day: "numeric", weekday: "short" });
export function formatDateTime(value: unknown): string {
  const ms = Date.parse(String(value ?? ""));
  return Number.isFinite(ms) ? dateTime.format(ms) : "—";
}
export function formatDay(value: unknown): string {
  const ms = Date.parse(String(value ?? ""));
  return Number.isFinite(ms) ? dateOnly.format(ms) : "日付なし";
}

export function newId(prefix: string): string {
  const bytes = new Uint8Array(6);
  globalThis.crypto.getRandomValues(bytes);
  return `${prefix}-${Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("")}`;
}

export const nowIso = () => new Date().toISOString();

// ---------- errors in everyday Japanese ----------

const REASONS: ReadonlyArray<readonly [RegExp, string]> = [
  [/state-unavailable/, "保存データを読み込めませんでした。データは消さずに残しています。"],
  [/save-failed|state-conflict|storage-unavailable|data-too-large/, "保存できませんでした。もう一度お試しください。"],
  [/Green-Cross/, "端末の外への送信は許可されていません。"],
  [/Credential Cards/, "パスワードや鍵などの秘密情報は保存できません。"],
  [/agent cannot substitute/, "この共有は本人の同意が必要です。"],
  [/Consent (required|scope mismatch)/, "送る前に同意の確認が必要です。"],
  [/(?<!access )already exists/, "同じ名前のものがすでにあります。"],
  [/That access already exists/, "その相手にはすでに共有しています。"],
  [/owner already has access/, "持ち主にはもともと権限があります。"],
  [/already in that folder/, "すでにそのフォルダにあります。"],
  [/already current/, "すでにこの版が使われています。"],
  [/Duplicate .* primary key/, "同じものがすでにあります。"],
  [/points to a missing|No .* with|No .* to copy from/, "対象が見つかりません。"],
  [/Missing required parameter|must be one of|non-negative/, "入力内容を確認してください。"],
  [/needs .* or |has .*=/, "今の状態ではこの操作はできません。"],
];

export function reasonOf(err: unknown): string {
  const e = err as { validation?: { submissionCriteria?: Array<{ configuredFailureMessage?: string }> }; message?: string };
  const fromValidation = e?.validation?.submissionCriteria?.map((c) => c.configuredFailureMessage).filter(Boolean).join(" ");
  return fromValidation || (typeof e?.message === "string" ? e.message : String(err));
}

export function toJapanese(reason: string, extra: ReadonlyArray<readonly [RegExp, string]> = []): string {
  for (const [re, text] of [...extra, ...REASONS]) if (re.test(reason)) return text;
  return "この操作はできませんでした。";
}

// ---------- app context: host + notices ----------

interface Notice {
  readonly id: number;
  readonly text: string;
  readonly tone: "info" | "error";
}

interface AppCtx {
  readonly host: AwaiHost | null;
  readonly notify: (text: string, tone?: Notice["tone"]) => void;
  readonly reasons: ReadonlyArray<readonly [RegExp, string]>;
}

const Ctx = createContext<AppCtx>({ host: null, notify: () => {}, reasons: [] });

export function AppProvider({ host, reasons = [], children }: { host: AwaiHost | null; reasons?: AppCtx["reasons"]; children: ReactNode }) {
  const [notices, setNotices] = useState<Notice[]>([]);
  const seq = useRef(0);
  const notify = useCallback((text: string, tone: Notice["tone"] = "info") => {
    const id = ++seq.current;
    setNotices((list) => [...list.slice(-2), { id, text, tone }]);
    setTimeout(() => setNotices((list) => list.filter((n) => n.id !== id)), 6000);
  }, []);
  const value = useMemo(() => ({ host, notify, reasons }), [host, notify, reasons]);
  return (
    <Ctx.Provider value={value}>
      {children}
      <div className="app-notices" role="status" aria-live="polite">
        {notices.map((n) => (
          <p key={n.id} className={n.tone === "error" ? "app-notice app-notice--error" : "app-notice"}>
            {n.text}
          </p>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export const useApp = () => useContext(Ctx);

/**
 * One ontology action through @osdk/react's useOsdkAction. `run` shows the
 * result as a notice and resolves to true when the action was executed.
 */
export function useAction<Q extends ActionDefinition<any>>(def: Q) {
  const action = useOsdkAction(def);
  const { notify, reasons } = useApp();
  const run = useCallback(
    async (params: Record<string, unknown>, done?: string): Promise<boolean> => {
      try {
        const validation = await action.validateAction(params as never);
        if (!validation || (validation as { result?: string }).result !== "VALID") {
          notify(toJapanese(reasonOf({ validation }), reasons), "error");
          return false;
        }
        await action.applyAction(params as never);
        if (done) notify(done);
        return true;
      } catch (err) {
        notify(toJapanese(reasonOf(err), reasons), "error");
        return false;
      }
    },
    [action, notify, reasons],
  );
  const check = useCallback(
    async (params: Record<string, unknown>): Promise<string | undefined> => {
      try {
        const v = await action.validateAction(params as never);
        if (v?.result === "VALID") return undefined;
        return toJapanese(reasonOf({ validation: v }), reasons);
      } catch (err) {
        return toJapanese(reasonOf(err), reasons);
      }
    },
    [action, reasons],
  );
  return { run, check, pending: action.isPending };
}

/** Opens one of this app's objects in another Awai app (Android intent through the host). */
export function useOpenInApp() {
  const { host, notify } = useApp();
  return useCallback(
    async (app: AwaiAppName, ref: ObjectRef) => {
      const result = host ? await host.openObject(app, ref) : "unsupported";
      if (result === "opened") return;
      notify(
        result === "not-installed"
          ? `「${AWAI_APPS[app]}」アプリが見つかりません。Awai ストアから入れてください。`
          : `この画面からは「${AWAI_APPS[app]}」アプリを開けません。`,
        "error",
      );
    },
    [host, notify],
  );
}

// ---------- layout ----------

export interface Tab<K extends string> {
  readonly key: K;
  readonly label: string;
  readonly icon: string;
}

export function AppBar({ title, onBack, actions }: { title: string; onBack?: () => void; actions?: ReactNode }) {
  return (
    <header className="app-bar">
      {onBack ? (
        <button type="button" className="icon-button" onClick={onBack} aria-label="戻る">
          <span aria-hidden="true">←</span>
        </button>
      ) : null}
      <AwaiHeading level={1} className="app-bar__title">{title}</AwaiHeading>
      <div className="app-bar__actions">{actions}</div>
    </header>
  );
}

export function BottomNav<K extends string>({ tabs, current, onSelect, label }: { tabs: readonly Tab<K>[]; current: K; onSelect: (k: K) => void; label: string }) {
  return <div onClickCapture={(event) => { const anchor = (event.target as HTMLElement).closest("a"); const key = anchor?.getAttribute("href")?.slice(1) as K | undefined; if (key) { event.preventDefault(); onSelect(key); } }}><AwaiNavigation label={label} current={current} items={tabs.map((t) => ({ id: t.key, label: t.label, href: `#${t.key}`, iconSrc: undefined }))} /></div>;
}

export function Button({
  kind = "tonal",
  destructive,
  children,
  ...rest
}: { kind?: "primary" | "tonal" | "text"; destructive?: boolean; children: ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <AwaiButton variant={kind} destructive={destructive} {...rest}>{children}</AwaiButton>;
}

export function Empty({ children }: { children: ReactNode }) {
  return <AwaiStatus className="awai-muted empty">{children}</AwaiStatus>;
}

export function Loading({ what }: { what: string }) {
  return <AwaiStack className="drive-loading"><AwaiStatus>{`${what}を読み込んでいます。`}</AwaiStatus><SkeletonBar width="72%" height={16} /></AwaiStack>;
}

export function Chip({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className="chip" aria-pressed={selected} onClick={onClick}>
      {children}
    </button>
  );
}

/** Modal dialog: labelled, traps nothing but returns focus, closes on Escape. */
export function Dialog({ title, onClose, children, footer }: { title: string; onClose: () => void; children: ReactNode; footer?: ReactNode }) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  // Focus moves into the dialog once, when it opens, and back to the opener
  // when it closes. A parent re-render must not move focus while typing.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const first = ref.current?.querySelector<HTMLElement>("input,select,textarea,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close.current();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      opener?.focus?.();
    };
  }, []);
  return (
    <div className="scrim" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby={id} ref={ref}>
        <h2 className="awai-heading" id={id}>
          {title}
        </h2>
        <div className="dialog__body">{children}</div>
        {footer ? <div className="dialog__actions">{footer}</div> : null}
      </div>
    </div>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: (id: string) => ReactNode }) {
  const id = useId();
  return <AwaiField id={id} label={label} hint={hint}>{children(id)}</AwaiField>;
}

/** Asks for one line of text (new name, folder name, …). */
export function TextPrompt({
  title,
  label,
  initial = "",
  submitLabel = "保存",
  onSubmit,
  onClose,
}: {
  title: string;
  label: string;
  initial?: string;
  submitLabel?: string;
  onSubmit: (value: string) => Promise<boolean> | boolean;
  onClose: () => void;
}) {
  const [value, setValue] = useState(initial);
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    if (!value.trim()) return;
    setBusy(true);
    const ok = await onSubmit(value.trim());
    setBusy(false);
    if (ok) onClose();
  };
  return (
    <Dialog
      title={title}
      onClose={onClose}
      footer={
        <>
          <Button kind="text" onClick={onClose}>
            キャンセル
          </Button>
          <Button kind="primary" onClick={submit} disabled={!value.trim() || busy} aria-busy={busy}>
            {submitLabel}
          </Button>
        </>
      }
    >
      <Field label={label}>
        {(id) => (
          <input
            id={id}
            value={value}
            maxLength={160}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") void submit();
            }}
          />
        )}
      </Field>
    </Dialog>
  );
}

export function Confirm({
  title,
  body,
  confirmLabel,
  destructive,
  onConfirm,
  onClose,
}: {
  title: string;
  body: ReactNode;
  confirmLabel: string;
  destructive?: boolean;
  onConfirm: () => Promise<boolean> | boolean;
  onClose: () => void;
}) {
  const [busy, setBusy] = useState(false);
  return (
    <Dialog
      title={title}
      onClose={onClose}
      footer={
        <>
          <Button kind="text" onClick={onClose}>
            キャンセル
          </Button>
          <Button
            kind="primary"
            destructive={destructive}
            disabled={busy}
            aria-busy={busy}
            onClick={async () => {
              setBusy(true);
              const ok = await onConfirm();
              setBusy(false);
              if (ok) onClose();
            }}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <p>{body}</p>
    </Dialog>
  );
}

export interface ConsentReceipt {
  readonly consentReceiptId: string;
  readonly consentScope: "confirm" | "owner";
  readonly actor: "user";
}

/** The canonical runtime broker owns the dialog and arms the approved action. */
export async function consentShare(payload: Record<string, unknown>, onApprove: () => Promise<unknown>): Promise<boolean> {
  try {
    return await shareThroughCanonicalConsent(payload, onApprove);
  } catch {
    return false;
  }
}

export async function consentUnshare(payload: Record<string, unknown>, onApprove: () => Promise<unknown>): Promise<boolean> {
  try {
    return await unshareThroughCanonicalConsent(payload, onApprove);
  } catch {
    return false;
  }
}

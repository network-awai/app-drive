// Awai Drive (Google Drive counterpart) on the Drive Ontology SDK: home with
// recent files and search, My Drive and shared drives, shared with me,
// starred, trash, file details with versions and comments, and devices.
import { useObservableClient, useOsdkClient } from "@osdk/react";
import { useEffect, useState } from "react";
import { loadSample } from "./osdk/sample";
import type { RootProps } from "./osdk/startApp";
import { DevicesScreen } from "./screens/devices";
import { FolderScreen, HomeScreen, MyDriveScreen, SharedScreen, SpaceScreen, StarredScreen, TrashScreen, type Nav } from "./screens/drive";
import { FileScreen } from "./screens/file";
import { BottomNav, useApp, type Tab } from "./ui/kit";
import { useStack } from "./ui/useStack";

type TabKey = "home" | "drive" | "shared" | "starred" | "trash" | "devices";
const TABS: readonly Tab<TabKey>[] = [
  { key: "home", label: "ホーム", icon: "⌂" },
  { key: "drive", label: "マイドライブ", icon: "📁" },
  { key: "shared", label: "共有", icon: "👥" },
  { key: "starred", label: "スター", icon: "★" },
  { key: "trash", label: "ゴミ箱", icon: "🗑" },
  { key: "devices", label: "端末", icon: "⚙" },
];

export const HOZON_REASONS: ReadonlyArray<readonly [RegExp, string]> = [
  [/same shared space as its parent|Moving between shared spaces/, "共有ドライブをまたいで移動することはできません。"],
  [/sharedSpaceId must match/, "フォルダと同じ共有ドライブに保存してください。"],
  [/Only shared space members can be managers/, "管理者にできるのは共有ドライブのメンバーだけです。"],
  [/needs granteePersonId|link share has no/, "共有する相手を確認してください。"],
  [/active file still uses this record/, "使用中のファイルのデータは破棄できません。"],
  [/anchor revision belongs to another file|revision belongs to another file/, "別のファイルの版は選べません。"],
  [/revisionNumber must be/, "ほかの版が先に保存されました。もう一度お試しください。"],
  [/contentSha256 must be/, "ファイルの内容を確認できませんでした。"],
];

export function App({ engine, initialOpen }: RootProps) {
  const [tab, setTab] = useState<TabKey>("home");
  const stack = useStack<Nav>(
    initialOpen?.objectType === "File"
      ? [{ kind: "file", fileId: initialOpen.primaryKey }]
      : initialOpen?.objectType === "Folder"
        ? [{ kind: "folder", folderId: initialOpen.primaryKey }]
        : [],
  );
  const [empty, setEmpty] = useState(engine.isEmpty());
  const client = useOsdkClient();
  const observable = useObservableClient();
  const { notify } = useApp();
  useEffect(() => {
    if (engine.status.loadError) notify("保存データを読み込めませんでした。データは消さずに残しています。", "error");
  }, [engine, notify]);

  const sample = async () => {
    await loadSample(client);
    await observable.invalidateAll?.();
    setEmpty(engine.isEmpty());
    notify("サンプルを入れました");
  };

  const top = stack.top;
  let screen;
  if (top?.kind === "file") screen = <FileScreen key={top.fileId} fileId={top.fileId} onBack={stack.pop} />;
  else if (top?.kind === "folder") screen = <FolderScreen key={top.folderId} folderId={top.folderId} go={stack.push} onBack={stack.pop} />;
  else if (top?.kind === "space") screen = <SpaceScreen key={top.sharedSpaceId} sharedSpaceId={top.sharedSpaceId} go={stack.push} onBack={stack.pop} />;
  else if (tab === "drive") screen = <MyDriveScreen go={stack.push} />;
  else if (tab === "shared") screen = <SharedScreen go={stack.push} />;
  else if (tab === "starred") screen = <StarredScreen go={stack.push} />;
  else if (tab === "trash") screen = <TrashScreen />;
  else if (tab === "devices") screen = <DevicesScreen onLoadSample={sample} empty={empty} />;
  else screen = <HomeScreen go={stack.push} />;

  return (
    <div className="app">
      {screen}
      <BottomNav
        label="Awai Drive"
        tabs={TABS}
        current={tab}
        onSelect={(k) => {
          stack.reset();
          setTab(k);
        }}
      />
    </div>
  );
}

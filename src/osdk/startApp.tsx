// Boots an Awai app: Awai Shell host -> on-device Ontology engine ->
// @osdk/client -> @osdk/react provider -> the app's screens.
// Shared verbatim by app-hozon, app-fairu and app-shashin.
import { OsdkProvider } from "@osdk/react";
import { StrictMode, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import metadata from "../../osdk/ontology-metadata.json";
import { AppProvider } from "../ui/kit";
import { createAwaiHost, type ObjectRef } from "./awaiHost";
import { LocalOntologyEngine, type OntologyMetadataJson } from "./localOntologyEngine";

export interface RootProps {
  readonly engine: LocalOntologyEngine;
  readonly initialOpen: ObjectRef | null;
}

export async function startApp(appId: string, Root: ComponentType<RootProps>, reasons: ReadonlyArray<readonly [RegExp, string]> = []) {
  const el = document.getElementById("root");
  if (!el) throw new Error("missing #root");
  document.documentElement.classList.add("awai-ui");
  const host = createAwaiHost(appId);
  try {
    await host.initialize();
  } catch {
    el.textContent = "アプリの準備ができませんでした。アプリを入れ直してください。";
    return;
  }
  const engine = new LocalOntologyEngine({ metadata: metadata as unknown as OntologyMetadataJson, store: host.shell });
  await engine.load();
  const initialOpen = await host.pendingOpen();
  createRoot(el).render(
    <StrictMode>
      <OsdkProvider client={engine.createClient()}>
        <AppProvider host={host} reasons={reasons}>
          <Root engine={engine} initialOpen={initialOpen} />
        </AppProvider>
      </OsdkProvider>
    </StrictMode>,
  );
}

// Schema summary read from the compiled ontology files (Node only: used by
// cli.mts and the tests, never by the app). Shared verbatim by app-hozon,
// app-fairu and app-shashin.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { CREDENTIAL_CARDS_ADR, GREEN_CROSS_ADR, ONTOLOGY_API_NAME, ONTOLOGY_NAMESPACE, ONTOLOGY_RID, REPO_FULL_NAME, RESERVED_YATAVERSE_PORT } from "./constants.mts";
import { QUERIES } from "./domain.mts";

const osdkDir = import.meta.dirname;

interface OntologyJson {
  ontology?: {
    objectTypes?: Record<string, unknown>;
    actionTypes?: Record<string, unknown>;
    linkTypes?: Record<string, unknown>;
    interfaceTypes?: Record<string, unknown>;
  };
  importedOntology?: {
    objectTypes?: Record<string, unknown>;
    interfaceTypes?: Record<string, unknown>;
  };
}

export function getSchemaSummary() {
  const raw = JSON.parse(readFileSync(join(osdkDir, "ontology.json"), "utf8")) as OntologyJson;
  const meta = JSON.parse(readFileSync(join(osdkDir, "repo-meta.ontology.json"), "utf8")) as OntologyJson;
  const ont = raw.ontology ?? {};
  const imp = raw.importedOntology ?? {};
  const linkEntries = Object.values(ont.linkTypes ?? {}) as Array<{
    linkType?: { definition?: { oneToMany?: { objectTypeRidOneSide?: string; objectTypeRidManySide?: string } } };
  }>;
  const importedNames = new Set(Object.keys(imp.objectTypes ?? {}));
  const crossLinks = linkEntries
    .map((entry) => entry?.linkType?.definition?.oneToMany)
    .filter((otm) => importedNames.has(otm?.objectTypeRidOneSide ?? "") || importedNames.has(otm?.objectTypeRidManySide ?? ""))
    .map((otm) => otm?.objectTypeRidOneSide ?? "");
  return {
    repo: REPO_FULL_NAME,
    ontologyRid: ONTOLOGY_RID,
    ontologyNamespace: ONTOLOGY_NAMESPACE,
    ontologyApiName: ONTOLOGY_API_NAME,
    objectTypes: Object.keys(ont.objectTypes ?? {}),
    actionTypes: Object.keys(ont.actionTypes ?? {}),
    linkTypes: Object.keys(ont.linkTypes ?? {}),
    queryTypes: QUERIES.map((q) => q.apiName),
    interfaceTypes: Object.keys(ont.interfaceTypes ?? {}),
    importedInterfaceTypes: Object.keys(imp.interfaceTypes ?? {}),
    importedObjectTypes: Object.keys(imp.objectTypes ?? {}),
    crossOntologyLinks: crossLinks,
    repoMetaObjectTypes: Object.keys(meta.ontology?.objectTypes ?? {}),
    kotobaOacPresent: existsSync(join(osdkDir, "ontology.oac.kotoba")),
    docsManifestPresent: existsSync(join(osdkDir, "docs-manifest.oac.kotoba")),
    adrs: { greenCross: GREEN_CROSS_ADR, credentialCards: CREDENTIAL_CARDS_ADR },
    reservedYataversePort: RESERVED_YATAVERSE_PORT,
  };
}

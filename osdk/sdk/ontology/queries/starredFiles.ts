import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { File } from '../objects/File.js';

export namespace starredFiles {
  export interface Signature {
    /**
     * Active starred files, sorted by name.
     */
    (): Promise<starredFiles.ReturnType>;
  }

  export type ReturnType = QueryResult.ObjectSetType<File>;
}

/**
 * Active starred files, sorted by name.
 */
export interface starredFiles extends QueryDefinition<starredFiles.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'starredFiles';
    description: 'Active starred files, sorted by name.';
    displayName: 'Starred';
    rid: 'ri.function-registry.main.function.networkAwaiAppHozon.starredFiles';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {};
    output: {
      nullable: false;
      objectSet: 'File';
      type: 'objectSet';
      __OsdkTargetType?: File;
    };
    signature: starredFiles.Signature;
  };
  apiName: 'starredFiles';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Active starred files, sorted by name.
 */
export const starredFiles: starredFiles = {
  apiName: 'starredFiles',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};

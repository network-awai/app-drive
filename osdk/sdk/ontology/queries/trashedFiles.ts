import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { File } from '../objects/File.js';

export namespace trashedFiles {
  export interface Signature {
    /**
     * Files in the trash, most recently trashed first.
     */
    (): Promise<trashedFiles.ReturnType>;
  }

  export type ReturnType = QueryResult.ObjectSetType<File>;
}

/**
 * Files in the trash, most recently trashed first.
 */
export interface trashedFiles extends QueryDefinition<trashedFiles.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'trashedFiles';
    description: 'Files in the trash, most recently trashed first.';
    displayName: 'Trash';
    rid: 'ri.function-registry.main.function.networkAwaiAppHozon.trashedFiles';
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
    signature: trashedFiles.Signature;
  };
  apiName: 'trashedFiles';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Files in the trash, most recently trashed first.
 */
export const trashedFiles: trashedFiles = {
  apiName: 'trashedFiles',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};

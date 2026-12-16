import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { File } from '../objects/File.js';

export namespace filesInFolder {
  export interface Signature {
    /**
     * Active files directly in a folder, sorted by name.
     */
    (query: filesInFolder.Parameters): Promise<filesInFolder.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: Folder to list
     */
    readonly folderId: QueryParam.PrimitiveType<'string'>;
  }

  export type ReturnType = QueryResult.ObjectSetType<File>;
}

/**
 * Active files directly in a folder, sorted by name.
 */
export interface filesInFolder extends QueryDefinition<filesInFolder.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'filesInFolder';
    description: 'Active files directly in a folder, sorted by name.';
    displayName: 'Files in Folder';
    rid: 'ri.function-registry.main.function.networkAwaiAppHozon.filesInFolder';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {
      /**
       *   description: Folder to list
       */
      folderId: {
        description: 'Folder to list';
        nullable: false;
        type: 'string';
      };
    };
    output: {
      nullable: false;
      objectSet: 'File';
      type: 'objectSet';
      __OsdkTargetType?: File;
    };
    signature: filesInFolder.Signature;
  };
  apiName: 'filesInFolder';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Active files directly in a folder, sorted by name.
 */
export const filesInFolder: filesInFolder = {
  apiName: 'filesInFolder',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};

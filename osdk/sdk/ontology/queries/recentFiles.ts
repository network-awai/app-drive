import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { File } from '../objects/File.js';

export namespace recentFiles {
  export interface Signature {
    /**
     * Active files by the latest of modified and last opened time, newest first.
     */
    (query: recentFiles.Parameters): Promise<recentFiles.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: Maximum number of files
     */
    readonly limit: QueryParam.PrimitiveType<'integer'>;
  }

  export type ReturnType = QueryResult.ObjectSetType<File>;
}

/**
 * Active files by the latest of modified and last opened time, newest first.
 */
export interface recentFiles extends QueryDefinition<recentFiles.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'recentFiles';
    description: 'Active files by the latest of modified and last opened time, newest first.';
    displayName: 'Recent';
    rid: 'ri.function-registry.main.function.networkAwaiAppHozon.recentFiles';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {
      /**
       *   description: Maximum number of files
       */
      limit: {
        description: 'Maximum number of files';
        nullable: false;
        type: 'integer';
      };
    };
    output: {
      nullable: false;
      objectSet: 'File';
      type: 'objectSet';
      __OsdkTargetType?: File;
    };
    signature: recentFiles.Signature;
  };
  apiName: 'recentFiles';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Active files by the latest of modified and last opened time, newest first.
 */
export const recentFiles: recentFiles = {
  apiName: 'recentFiles',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};

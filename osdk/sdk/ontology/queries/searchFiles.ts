import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { File } from '../objects/File.js';

export namespace searchFiles {
  export interface Signature {
    /**
     * Active files whose name contains the text (case-insensitive) and whose MIME type starts with the prefix (e.g. image/). Both are optional.
     */
    (query: searchFiles.Parameters): Promise<searchFiles.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: MIME type prefix
     */
    readonly mimeTypePrefix: QueryParam.PrimitiveType<'string'>;

    /**
     *   description: Text the name contains
     */
    readonly nameContains: QueryParam.PrimitiveType<'string'>;
  }

  export type ReturnType = QueryResult.ObjectSetType<File>;
}

/**
 * Active files whose name contains the text (case-insensitive) and whose MIME type starts with the prefix (e.g. image/). Both are optional.
 */
export interface searchFiles extends QueryDefinition<searchFiles.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'searchFiles';
    description: 'Active files whose name contains the text (case-insensitive) and whose MIME type starts with the prefix (e.g. image/). Both are optional.';
    displayName: 'Search';
    rid: 'ri.function-registry.main.function.networkAwaiAppHozon.searchFiles';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {
      /**
       *   description: MIME type prefix
       */
      mimeTypePrefix: {
        description: 'MIME type prefix';
        nullable: false;
        type: 'string';
      };
      /**
       *   description: Text the name contains
       */
      nameContains: {
        description: 'Text the name contains';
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
    signature: searchFiles.Signature;
  };
  apiName: 'searchFiles';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Active files whose name contains the text (case-insensitive) and whose MIME type starts with the prefix (e.g. image/). Both are optional.
 */
export const searchFiles: searchFiles = {
  apiName: 'searchFiles',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};

import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Revision } from '../objects/Revision.js';

export namespace fileRevisions {
  export interface Signature {
    /**
     * Revisions of a file, newest first.
     */
    (query: fileRevisions.Parameters): Promise<fileRevisions.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: File
     */
    readonly fileId: QueryParam.PrimitiveType<'string'>;
  }

  export type ReturnType = QueryResult.ObjectSetType<Revision>;
}

/**
 * Revisions of a file, newest first.
 */
export interface fileRevisions extends QueryDefinition<fileRevisions.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'fileRevisions';
    description: 'Revisions of a file, newest first.';
    displayName: 'Version History';
    rid: 'ri.function-registry.main.function.networkAwaiAppHozon.fileRevisions';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {
      /**
       *   description: File
       */
      fileId: {
        description: 'File';
        nullable: false;
        type: 'string';
      };
    };
    output: {
      nullable: false;
      objectSet: 'Revision';
      type: 'objectSet';
      __OsdkTargetType?: Revision;
    };
    signature: fileRevisions.Signature;
  };
  apiName: 'fileRevisions';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Revisions of a file, newest first.
 */
export const fileRevisions: fileRevisions = {
  apiName: 'fileRevisions',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};

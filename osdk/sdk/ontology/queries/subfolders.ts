import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Folder } from '../objects/Folder.js';

export namespace subfolders {
  export interface Signature {
    /**
     * Active folders directly in a folder, sorted by name.
     */
    (query: subfolders.Parameters): Promise<subfolders.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: Parent folder
     */
    readonly folderId: QueryParam.PrimitiveType<'string'>;
  }

  export type ReturnType = QueryResult.ObjectSetType<Folder>;
}

/**
 * Active folders directly in a folder, sorted by name.
 */
export interface subfolders extends QueryDefinition<subfolders.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'subfolders';
    description: 'Active folders directly in a folder, sorted by name.';
    displayName: 'Subfolders';
    rid: 'ri.function-registry.main.function.networkAwaiAppHozon.subfolders';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {
      /**
       *   description: Parent folder
       */
      folderId: {
        description: 'Parent folder';
        nullable: false;
        type: 'string';
      };
    };
    output: {
      nullable: false;
      objectSet: 'Folder';
      type: 'objectSet';
      __OsdkTargetType?: Folder;
    };
    signature: subfolders.Signature;
  };
  apiName: 'subfolders';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Active folders directly in a folder, sorted by name.
 */
export const subfolders: subfolders = {
  apiName: 'subfolders',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};

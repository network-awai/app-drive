import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Comment } from '../objects/Comment.js';

export namespace openComments {
  export interface Signature {
    /**
     * Open comments on a file, oldest first.
     */
    (query: openComments.Parameters): Promise<openComments.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: File
     */
    readonly fileId: QueryParam.PrimitiveType<'string'>;
  }

  export type ReturnType = QueryResult.ObjectSetType<Comment>;
}

/**
 * Open comments on a file, oldest first.
 */
export interface openComments extends QueryDefinition<openComments.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'openComments';
    description: 'Open comments on a file, oldest first.';
    displayName: 'Open Comments';
    rid: 'ri.function-registry.main.function.networkAwaiAppHozon.openComments';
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
      objectSet: 'Comment';
      type: 'objectSet';
      __OsdkTargetType?: Comment;
    };
    signature: openComments.Signature;
  };
  apiName: 'openComments';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Open comments on a file, oldest first.
 */
export const openComments: openComments = {
  apiName: 'openComments',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};

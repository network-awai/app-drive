import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { File } from '../objects/File.js';

export namespace sharedWithMe {
  export interface Signature {
    /**
     * Active files someone else owns that a person can open: shared with them directly or through a shared folder. Most recently modified first.
     */
    (query: sharedWithMe.Parameters): Promise<sharedWithMe.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: renrakusaki Person primary key of the viewer
     */
    readonly personId: QueryParam.PrimitiveType<'string'>;
  }

  export type ReturnType = QueryResult.ObjectSetType<File>;
}

/**
 * Active files someone else owns that a person can open: shared with them directly or through a shared folder. Most recently modified first.
 */
export interface sharedWithMe extends QueryDefinition<sharedWithMe.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'sharedWithMe';
    description: 'Active files someone else owns that a person can open: shared with them directly or through a shared folder. Most recently modified first.';
    displayName: 'Shared with Me';
    rid: 'ri.function-registry.main.function.networkAwaiAppHozon.sharedWithMe';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {
      /**
       *   description: renrakusaki Person primary key of the viewer
       */
      personId: {
        description: 'renrakusaki Person primary key of the viewer';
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
    signature: sharedWithMe.Signature;
  };
  apiName: 'sharedWithMe';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Active files someone else owns that a person can open: shared with them directly or through a shared folder. Most recently modified first.
 */
export const sharedWithMe: sharedWithMe = {
  apiName: 'sharedWithMe',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};

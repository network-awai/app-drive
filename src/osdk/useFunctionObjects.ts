// A Function (query type) that returns an object set, read through
// @osdk/react: useOsdkFunction runs it on the device runtime and re-runs it
// when the listed object types change; useObjectSet loads its objects.
import type { ObjectSet, ObjectTypeDefinition, QueryDefinition } from "@osdk/api";
import { useObjectSet, useOsdkFunction, type UseOsdkFunctionOptions } from "@osdk/react";

export function useFunctionObjects<Q extends QueryDefinition<unknown>, T extends ObjectTypeDefinition>(
  fn: Q,
  _objectType: T,
  options: UseOsdkFunctionOptions<Q>,
) {
  const result = useOsdkFunction(fn, options);
  const set = result.data as unknown as ObjectSet<T> | undefined;
  const rows = useObjectSet(set, { enabled: Boolean(set) && options.enabled !== false });
  return {
    data: set ? rows.data : undefined,
    isLoading: result.isLoading || (Boolean(set) && rows.isLoading && !rows.data),
    error: result.error ?? rows.error,
  };
}

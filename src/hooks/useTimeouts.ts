import { useCallback, useEffect, useMemo, useRef } from 'react';

/** setTimeout that is cleared automatically on unmount (or by calling `clear`). */
export function useTimeouts() {
  const ids = useRef(new Set<number>());
  const clear = useCallback(() => {
    ids.current.forEach(window.clearTimeout);
    ids.current.clear();
  }, []);
  useEffect(() => clear, [clear]);
  const later = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      ids.current.delete(id);
      fn();
    }, ms);
    ids.current.add(id);
  }, []);
  return useMemo(() => Object.assign(later, { clear }), [later, clear]);
}

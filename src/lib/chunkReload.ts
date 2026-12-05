const KEY = 'chunk-reload-at';

/**
 * After a new deploy, a tab that was opened earlier still points at old JS files that no longer exist.
 * Reload once to pick up the new build. The timestamp stops an endless reload loop if the file is truly missing.
 */
export function reloadOnce(): boolean {
  const last = Number(sessionStorage.getItem(KEY) ?? 0);
  if (Date.now() - last < 15_000) return false;
  sessionStorage.setItem(KEY, String(Date.now()));
  window.location.reload();
  return true;
}

export const isChunkError = (error: unknown) =>
  error instanceof Error &&
  /dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(
    error.message,
  );

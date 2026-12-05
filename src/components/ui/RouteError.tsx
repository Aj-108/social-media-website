import { useEffect } from 'react';
import { useRouteError } from 'react-router-dom';
import { isChunkError, reloadOnce } from '../../lib/chunkReload';

/** Shown instead of React Router's default error screen. */
export default function RouteError() {
  const error = useRouteError();
  const chunk = isChunkError(error);
  useEffect(() => {
    if (chunk) reloadOnce();
  }, [chunk]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-space-md bg-surface px-margin text-center">
      <h1 className="font-headline-lg text-headline-lg text-on-surface">Something went wrong.</h1>
      <p className="max-w-md font-body-lg text-body-lg text-on-surface-variant">
        {chunk
          ? 'The site was just updated. Reload the page to get the latest version.'
          : 'An unexpected error happened. Please try again.'}
      </p>
      <div className="flex flex-wrap justify-center gap-space-sm">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary transition-all hover:bg-primary-container"
        >
          Reload page
        </button>
        <a
          href="/"
          className="rounded-full bg-surface-container-high px-space-lg py-space-sm font-label-lg text-label-lg text-on-surface transition-colors hover:bg-surface-bright"
        >
          Back to Home
        </a>
      </div>
    </main>
  );
}

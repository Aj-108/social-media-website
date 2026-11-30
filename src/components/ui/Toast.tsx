import clsx from 'clsx';

export default function Toast({ message }: { message: string }) {
  return (
    <div
      role="status"
      className={clsx(
        'fixed bottom-8 left-1/2 z-50 flex w-max max-w-[90vw] -translate-x-1/2 items-center gap-2 rounded-xl bg-secondary px-space-md py-space-sm font-label-lg text-label-lg text-on-secondary shadow-2xl transition-all duration-300',
        message ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      {message && (
        <>
          <span className="material-symbols-outlined">check_circle</span>
          <span>{message}</span>
        </>
      )}
    </div>
  );
}

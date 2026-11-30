import { useCallback, useState } from 'react';
import { useTimeouts } from './useTimeouts';

export function useToast(defaultDuration = 2600) {
  const [toast, setToast] = useState('');
  // kept while the toast fades out so its text does not vanish early
  const [lastToast, setLastToast] = useState('');
  const later = useTimeouts();
  const showToast = useCallback(
    (message: string, duration = defaultDuration) => {
      later.clear();
      setToast(message);
      setLastToast(message);
      later(() => setToast(''), duration);
    },
    [defaultDuration, later],
  );
  return { toast, lastToast, showToast };
}

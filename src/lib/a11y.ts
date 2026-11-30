import type { KeyboardEvent } from 'react';

/** Enter / Space support for clickable non-button elements. */
export const onActivate = (action: () => void) => (e: KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    action();
  }
};

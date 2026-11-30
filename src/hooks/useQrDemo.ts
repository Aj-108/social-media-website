import { useEffect, useReducer, useRef } from 'react';
import { useTimeouts } from './useTimeouts';

export type QrScreen = 'welcome' | 'menu' | 'customise' | 'cart' | 'confirmed' | 'tracking';

const BASE_PRICE = 490;
const ADDON_PRICE = { stracciatella: 90, truffle: 60 };

const initialState = {
  screen: 'welcome' as QrScreen,
  guests: '2',
  spice: 1,
  quantity: 1,
  crust: 0,
  stracciatella: true,
  truffle: false,
  menu: { query: '', chip: 'all', mode: 'chip' as 'chip' | 'search' },
  cartBadge: false,
  added: [] as string[],
  server: 'idle' as 'idle' | 'alerting' | 'coming',
};
type State = typeof initialState;
type Action = { type: 'patch'; patch: (state: State) => Partial<State> } | { type: 'reset' };

function reducer(state: State, action: Action): State {
  return action.type === 'reset' ? initialState : { ...state, ...action.patch(state) };
}

export function useQrDemo() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const viewportRef = useRef<HTMLDivElement>(null);
  const later = useTimeouts();
  const patch = (fn: (s: State) => Partial<State>) => dispatch({ type: 'patch', patch: fn });
  const go = (screen: QrScreen) => {
    patch(() => ({ screen }));
    viewportRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    viewportRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [state.screen]);

  const total =
    (BASE_PRICE +
      state.crust +
      (state.stracciatella ? ADDON_PRICE.stracciatella : 0) +
      (state.truffle ? ADDON_PRICE.truffle : 0)) *
    state.quantity;

  return {
    ...state,
    total,
    viewportRef,
    go,
    setGuests: (guests: string) => patch(() => ({ guests })),
    setSpice: (spice: number) => patch(() => ({ spice })),
    setCrust: (crust: number) => patch(() => ({ crust })),
    toggleAddon: (key: 'stracciatella' | 'truffle') => patch((s) => ({ [key]: !s[key] })),
    step: (by: number) => patch((s) => ({ quantity: Math.max(1, s.quantity + by) })),
    search: (query: string) => patch((s) => ({ menu: { ...s.menu, query, mode: 'search' } })),
    filter: (chip: string) => patch((s) => ({ menu: { ...s.menu, chip, mode: 'chip' } })),
    /** As in the original demo, the latest action (search or chip) decides what is shown. */
    isVisible: (dish: { name: string; diet: string; category: string }) => {
      const { query, chip, mode } = state.menu;
      if (mode === 'search') return dish.name.toLowerCase().includes(query.toLowerCase().trim());
      if (chip === 'all') return true;
      return chip === 'special' ? dish.category === 'special' : dish.diet === chip;
    },
    quickAdd: (id: string) => {
      patch((s) => ({ added: [...s.added, id] }));
      later(() => patch((s) => ({ added: s.added.filter((x) => x !== id) })), 1500);
    },
    saveItem: () => {
      patch(() => ({ cartBadge: true }));
      go('cart');
    },
    callServer: () => {
      patch(() => ({ server: 'alerting' }));
      later(() => {
        patch(() => ({ server: 'coming' }));
        later(() => patch(() => ({ server: 'idle' })), 3000);
      }, 1000);
    },
    reset: () => {
      later.clear();
      dispatch({ type: 'reset' });
      viewportRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    },
  };
}

export type QrDemo = ReturnType<typeof useQrDemo>;

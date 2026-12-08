import { useSyncExternalStore } from 'react';

// Mobile "posts" sidebar drawer. The single global <Navbar> owns the toggle button while the
// Posts pages own the drawer itself, so the open/closed state lives in this tiny shared store.
let open = false;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => { listeners.delete(cb); };
};

export const sidebarDrawer = {
  set(value: boolean) {
    if (open === value) return;
    open = value;
    emit();
  },
  toggle() {
    sidebarDrawer.set(!open);
  },
};

export function useSidebarDrawer() {
  const isOpen = useSyncExternalStore(subscribe, () => open, () => false);
  return { isOpen, setOpen: sidebarDrawer.set, toggle: sidebarDrawer.toggle };
}

import { useSyncExternalStore } from 'react';
const subscribe = (callback) => {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
};
const getSnapshot = () => window.location.hash;
export function useRoute() {
  const hash = useSyncExternalStore(subscribe, getSnapshot, () => '');
  return hash.startsWith('#/') ? hash.slice(2) : '';
}
export async function copyText(value) {
  if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable. Select and copy the text manually.');
  await navigator.clipboard.writeText(value);
}
export function shareablePath(path) {
  return `${window.location.origin}${window.location.pathname}#/${path}`;
}

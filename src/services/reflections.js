import { getItem, setItem } from './storage';

const SAVED = 'bibly:savedReflections'; // array of verse ids
const READ = 'bibly:readReflections'; // array of verse ids

export async function getSavedIds() {
  return (await getItem(SAVED)) ?? [];
}

export async function isSaved(id) {
  return (await getSavedIds()).includes(id);
}

// returns true if it is now saved, false if it was removed
export async function toggleSaved(id) {
  const ids = await getSavedIds();
  const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  await setItem(SAVED, next);
  return next.includes(id);
}

export async function markRead(id) {
  const ids = (await getItem(READ)) ?? [];
  if (!ids.includes(id)) await setItem(READ, [...ids, id]);
}

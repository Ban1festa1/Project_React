export const columnOrder = ['backlog', 'ready', 'inProgress', 'finished'];

export const titles = {
  backlog: 'Backlog',
  ready: 'Ready',
  inProgress: 'In Progress',
  finished: 'Finished',
};

export function previousOf(key) {
  const idx = columnOrder.indexOf(key);
  return idx > 0 ? columnOrder[idx - 1] : null;
}


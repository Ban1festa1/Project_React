import { useEffect, useState } from "react";
import { initialData } from "./dataMock";

const KEY = "kanban-data-v1";

function normalize(src) {
  const safe = src && typeof src === "object" ? src : {};
  const c = { ...(safe.columns || {}) };

  if (c.inprogress && !c.inProgress) {
    c.inProgress = c.inprogress;
    delete c.inprogress;
  }

  return {
    columns: {
      backlog: Array.isArray(c.backlog) ? c.backlog : [],
      ready: Array.isArray(c.ready) ? c.ready : [],
      inProgress: Array.isArray(c.inProgress) ? c.inProgress : [],
      finished: Array.isArray(c.finished) ? c.finished : [],
    },
  };
}

export default function useLocalStorageState() {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(KEY);
      return normalize(raw ? JSON.parse(raw) : initialData);
    } catch {
      return normalize(initialData);
    }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state]);

  return [state, setState];
}

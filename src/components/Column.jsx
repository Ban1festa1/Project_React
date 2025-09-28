import { useNavigate } from "react-router-dom";
import { previousOf } from "../router";
import { useState } from "react";

export default function Column({ k, title, data, setData, adding, setAdding }) {
  const nav = useNavigate();
  const items = (data.columns[k] || []);
  const prevKey = previousOf(k);
  const prevItems = prevKey ? (data.columns[prevKey] || []) : [];

  const isBacklog = k === "backlog";

  const [newTitle, setNewTitle] = useState("");
  const [picking, setPicking] = useState(false);
  const [selectId, setSelectId] = useState("");

  const openTask = (id) => nav(`/tasks/${id}`);

  function addBacklog() {
    if (!newTitle.trim()) return;
    const id = `t${Date.now()}${Math.floor(Math.random() * 1000)}`;
    const task = { id, name: newTitle.trim(), description: "" };
    setData(s => ({
      ...s,
      columns: {
        ...s.columns,
        backlog: [...s.columns.backlog, task]
      }
    }));
    setNewTitle("");
    setAdding(false);
  }

  function startPicking() {
    if (!prevItems.length) return;
    setPicking(true);
  }

  function onPick(e) {
    const id = e.target.value;
    if (!id) return;
    setData(s => {
      const src = s.columns[prevKey];
      const moved = src.find(t => t.id === id);
      return {
        ...s,
        columns: {
          ...s.columns,
          [prevKey]: src.filter(t => t.id !== id),
          [k]: [...s.columns[k], moved]
        }
      };
    });
    setSelectId("");
    setPicking(false);
  }

  function removeTask(taskId) {
    setData(s => ({
      ...s,
      columns: {
        ...s.columns,
        [k]: s.columns[k].filter(t => t.id !== taskId)
      }
    }));
  }

  return (
    <section className="column" aria-label={title}>
      <h3>{title}</h3>

      <div className="cards">
        {items.map(item => (
          <div key={item.id} className="card">
            <button
              className="card-title"
              onClick={() => openTask(item.id)}
              title="Open task"
            >
              {item.name}
            </button>
            <button
              className="delete-btn"
              title="Delete task"
              aria-label="Delete task"
              onClick={() => removeTask(item.id)}
            >
              ×
            </button>
          </div>
        ))}

        <div className="addRow">
          {isBacklog ? (
            <>
              {adding && (
                <input
                  className="input"
                  placeholder="New task title..."
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  autoFocus
                />
              )}

              {adding ? (
                <button className="btn" onClick={addBacklog}>Submit</button>
              ) : (
                <button
                  type="button"
                  className="add-link"
                  onClick={() => setAdding(true)}
                >
                  Add card
                </button>
              )}
            </>
          ) : (
            <>
              {picking ? (
                <select
                  className="select"
                  value={selectId}
                  onChange={onPick}
                  autoFocus
                >
                  <option value="">Select task…</option>
                  {prevItems.map(t => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              ) : (
                <button
                  type="button"
                  className="add-link"
                  onClick={startPicking}
                  disabled={!prevItems.length}
                >
                  Add card
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}


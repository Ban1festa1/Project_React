import { useParams, useNavigate } from "react-router-dom";
import useLocalStorageState from "../useLocalStorageState";

const FALLBACK_TEXT = `Это был тёмный лес, издали казавшийся непроходимым.
Там Пахапиль охотился, глушил рыбу, спал на еловых ветках.
Короче – жил, пока русские не выгнали оккупантов.
А когда немцы ушли, Пахапиль вернулся.
Он появился в Раквере, где советский капитан наградил его медалью.
Медаль была украшена четырьмя непонятными словами, фигурой и восклицательным знаком.`;

export default function TaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data] = useLocalStorageState();

  const allTasks = Object.values(data.columns).flat();
  const task = allTasks.find((t) => t.id === id);

  if (!task) {
    navigate("/");
    return null;
  }

  const saved = (task.description || "").trim();

  const text =
    saved && saved.includes("\n")
      ? saved
      : FALLBACK_TEXT;

  return (
    <div className="task-wrap">
      <button
        className="close"
        aria-label="Close"
        onClick={() => navigate("/")}
      >
        ✕
      </button>

      <h2 className="task-title">{task.name}</h2>

      {/* переносы видимы благодаря white-space: pre-line в CSS */}
      <div className="task-text">{text}</div>
    </div>
  );
}

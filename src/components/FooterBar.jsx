import useLocalStorageState from "../useLocalStorageState";

export default function FooterBar() {
  const [data] = useLocalStorageState();

  const active = data.columns.backlog.length;
  const finished = data.columns.finished.length;

  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="footer">
        {/* левая часть */}
        <div className="counts">
          <span>Active tasks: <b>{active}</b></span>
          <span>Finished tasks: <b>{finished}</b></span>
        </div>

        {/* правая часть */}
        <div className="credits">
          Kanban board by <b>&lt;NAME&gt;</b>, <b>{year}</b>
        </div>
      </div>
    </footer>
  );
}


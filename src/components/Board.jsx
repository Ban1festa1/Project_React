import useLocalStorageState from "../useLocalStorageState";
import Column from "./Column";
import { columnOrder, titles } from "../router";
import { useState } from "react";

export default function Board() {
  const [data, setData] = useLocalStorageState();
  const [adding, setAdding] = useState(false);

  return (
    <div className="board">
      {columnOrder.map((key) => (
        <Column
          key={key}
          k={key}
          title={titles[key]}
          data={data}
          setData={setData}
          adding={adding}
          setAdding={setAdding}
        />
      ))}
    </div>
  );
}


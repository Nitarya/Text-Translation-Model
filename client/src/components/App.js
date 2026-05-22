import { useState } from "react";
import "../styles/App.css";
import Translate from "./Translate";
import History from "./History";

function App() {
  const [historyRefresh, setHistoryRefresh] = useState(0);

  return (
    <>
      <Translate onTranslated={() => setHistoryRefresh((n) => n + 1)} />
      <History refreshKey={historyRefresh} />
    </>
  );
}

export default App;

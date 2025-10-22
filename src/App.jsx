import RedixCounter from "./components/RedixCounter";
import Value from "./components/Value";
import Adder from "./components/Adder";
import Timer from "./components/Timer";
import Temperature from "./components/Temperature";

import "./App.css";
import { useState } from "react";

function App() {
  const [counter, setCounter] = useState(0)

  return (
    <div>
      <Value name={'COUNTER'} value={counter} setValue={setCounter}/>

      <Adder name={'ADD'}/>

      <Timer name={'TIMER'}/>

      <Temperature name={'TEMPERATURES'}/>
      {/* <RedixCounter /> */}
      <h1 className="text-center mt-3">67147511 นายธุรานนท์ ห่อทอง</h1>
    </div>
  );
}

export default App;

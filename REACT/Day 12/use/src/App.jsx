import React from 'react'
import { useState } from "react";
import Counter from "./component/Counter";
import CounterNoDeps from "./component/CounterNoDeps";
import Timer from "./component/Timer";

import CombinedCounter from "./component/CombinedCounter";

const App = () => {
  return (
    <div><Counter/>
    <CounterNoDeps/>
    <Timer/>
    
    <CombinedCounter/></div>
  )
}

export default App
import { useState,useEffect } from 'react'

import './App.css'

function App() {
  const [Goal, setGoal] = useState(0)

  function GoalMara(){
        setGoal((Goal)=>Goal +1)
    }
  useEffect(()=>{alert("goallll!!!!")},[Goal])
  return (
    <>
      <button onClick={GoalMara}>isak scored a goal: {Goal}</button>
    </>
  )
}

export default App

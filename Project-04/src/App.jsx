import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'

function App() {
  const [goal, setGoal] = useState(0)
  function increase(){
    setGoal ((goal)=> goal+1)
  }

  useEffect(()=>{alert("isak scored")},[goal])
  return (
   <>

      <div onClick={increase}> isak scored {goal} goals</div>
   </>
  )
}

export default App

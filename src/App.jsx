import { useState } from 'react'

import './App.css'
import Card from './tail/Card'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <h1 className="bg-green-400 text-red p4v rounded-xl">hie tailwind </h1>
      <img src="https://images.pexels.com/photos/32569058/pexels-photo-32569058.jpeg" alt="preti"></img>
      <Card text="use me" />
       <Card/>

    </>
  )
}

export default App  
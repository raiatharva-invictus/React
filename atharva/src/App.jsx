import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Greeting from './components/Greeting'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>React Counter</h1>
      
      <div className="card">
        <div className="counter-display">
          <h2>Count: {count}</h2>
        </div>
        
        <div className="counter-buttons">
          <button onClick={() => setCount(count - 1)}>Decrement</button>
          <button onClick={() => setCount(0)}>Reset</button>
          <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
      </div>
    </>
  )
}

export default App

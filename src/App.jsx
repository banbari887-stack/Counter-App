import { useState } from 'react'
import './App.css'
import Button from './Compponents/Button';

function App() {

  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Counter App</h1>
      <p>Current Count {count}</p>
      <div className='buttons'>
        <Button text="➕ INCREMENT" func={()=> setCount(count => count + 1)}/>
        <Button text="➖ DECREMENT" func={()=> setCount(count => count - 1)}/>
        <Button text="🔃 RESET" func={()=> setCount(0)}/>
      </div>
    </>
  )
}

export default App

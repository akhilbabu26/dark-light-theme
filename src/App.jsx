import React, {useState} from 'react'
import './navCss/nav.css'

function App() {
  const [color, setColor] = useState(false);


  return (
    <div className={color ? "dark":"light"}>
      <button onClick={()=>{setColor(!color)}}>
        {color ? "Light": "Dark"}
      </button>  
    </div>
  )
}

export default App
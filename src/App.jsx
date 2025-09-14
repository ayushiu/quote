
import { useState } from 'react'
import './App.css'

function App() {
  const quotes = ["The best way to get started is to quit talking and begin doing.",
    "Don’t let yesterday take up too much of today.",
    "It’s not whether you get knocked down, it’s whether you get up.",
    "If you are working on something exciting, it will keep you motivated.",
    "Success is not in what you have, but who you are."]
    const[quote , setQuote] = useState(quotes[0])
    const getRandomQuote = ()=>{
      const randomIndex = Math.floor(Math.random()* quotes.length
      )
      setQuote(quotes[randomIndex])
    }


  return (
   <div className='app'>
    <h1>Quote Generator</h1>
    <div className="quote-box">
      <p>'{quote}'</p>
    </div>
    <button onClick={getRandomQuote}>
      Generate
    </button>
   </div>
  )
}

export default App

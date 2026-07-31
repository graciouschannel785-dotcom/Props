import { useState } from 'react'
import './App.css'

function App() {
  const [option, setoption] = useState(null)

  return (
    <>
    <div className="container">
      <h2>News Trending</h2>


        <div className="button">
            <button onClick={()=> setoption("GoodNew")}>Good News</button>
            <button onClick={()=> setoption("Headline")}>Headline</button>
        </div> 
    </div>
    <div className="card">
      {option  ?(
         
        <>
        <h2>{news[option].title}</h2>
        <p>{news[option].description}</p>
        <img src={news[option].image} alt={news[option].title} />
        </>
      ):(null)

      }
    </div>

    </>
  )
}

export default App

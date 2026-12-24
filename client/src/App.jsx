import { useState } from 'react'
import './App.css'
import GetRequest from './pages/GetRequest'
import PostRequest from './pages/Postrequest'

function App() {
  const [page, setPage] = useState("get")

  return (
    <main className='container'>
      <h1>HTTP Fundamentals</h1>
      <p>Frontend Security Learning - Project 01</p>

      <nav>
        <button onClick={() => setPage("get")}>GET Request</button>
        <button onClick={() => setPage("post")}>POST Request</button>
      </nav>

      {page === "get" ? (
        <GetRequest />
      ) : (
        <PostRequest />
      )}
    </main>
  )
}

export default App

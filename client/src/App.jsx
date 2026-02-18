import { useState, useEffect, use } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState("");
  
  useEffect(() => {
    fetch('http://192.168.0.154:5000/api/message')
    .then((res) => res.json())
    .then((data) => {
      setMessage(data.message);
    })
    .catch((err) => {
      console.error('Error fetching message:', err);
    });
  }, [])

  return (
    <>
      <h1>Welcome to Full Stack Deploy With Docket and VPS</h1>
      <h2>Deploying a React app with Node Js backend with Docker and a VPS</h2>
      <h2>Data Received : {message}</h2>
    </>
  )
}

export default App

import { useState, useEffect } from "react"

function App() {
  const [status, setStatus] = useState("checking...")

  useEffect(() => {
    fetch("http://localhost:8000/health")
      .then(res => res.json())
      .then(data => setStatus(data.status))
      .catch(() => setStatus("backend not reachable"))
  }, [])

  return (
    <div style={{ padding: "2rem", fontFamily: "monospace" }}>
      <h1>DebugMentor</h1>
      <p>Backend status: <strong>{status}</strong></p>
    </div>
  )
}

export default App
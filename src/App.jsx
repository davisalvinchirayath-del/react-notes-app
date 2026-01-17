import { useState, useEffect } from "react"

function App() {
  const [note, setNote] = useState("")
  const [notes, setNotes] = useState([])

  useEffect(() => {
    const saved = localStorage.getItem("notes")
    if (saved) setNotes(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes))
  }, [notes])

  return (
    <>
      <h1>Notes</h1>
      <input
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write note"
      />
      <button
        onClick={() => {
          if (!note) return
          setNotes([...notes, note])
          setNote("")
        }}
      >
        Add
      </button>

      <ul>
        {notes.map((n, i) => (
          <li key={i}>{n}</li>
        ))}
      </ul>
    </>
  )
}

export default App

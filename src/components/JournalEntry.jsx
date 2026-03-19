import { useState } from 'react'
import MoodPicker from './MoodPicker'
export default function JournalEntry({ onAdd, moods }) {
  const [text, setText] = useState('')
  const [mood, setMood] = useState(moods[0])
  const submit = () => {
    if (!text.trim()) return
    onAdd(text.trim(), mood)
    setText('')
  }
  return (
    <div className="entry-card">
      <MoodPicker moods={moods} selected={mood} onSelect={setMood} />
      <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Write your thoughts..." />
      <button className="btn-primary" onClick={submit}>Add Entry</button>
    </div>
  )
}

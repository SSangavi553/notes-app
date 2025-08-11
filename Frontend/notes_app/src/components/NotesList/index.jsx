import { useState } from 'react'
import './index.css'

const NotesList = (props) => {
  const { details, onDelete, onUpdate } = props
  const { id, title, desc } = details

  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(title)
  const [editDesc, setEditDesc] = useState(desc)

  const handleEdit = () => {
    if (isEditing) {
      // Save the updated note
      onUpdate(id, editTitle, editDesc)
    }
    setIsEditing(!isEditing)
  }

  const handleDelete = () => {
    onDelete(id)
  }

  return (
    <div className="note-card">
      <input
        type="text"
        className="note-input"
        value={editTitle}
        onChange={(e) => setEditTitle(e.target.value)}
        readOnly={!isEditing}
      />
      <textarea
        className="note-textarea"
        rows="4"
        value={editDesc}
        onChange={(e) => setEditDesc(e.target.value)}
        readOnly={!isEditing}
      />
      <div className="note-actions">
        <button onClick={handleEdit} className="note-btn">
          {isEditing ? 'Save' : 'Edit'}
        </button>
        <button onClick={handleDelete} className="note-btn delete-btn">
          Delete
        </button>
      </div>
    </div>
  )
}

export default NotesList

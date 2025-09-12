import { useEffect, useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import axios from "axios";
import NotesList from '../NotesList';
import './index.css';

const Notes = () => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");

  // Redirect to login if no user
  useEffect(() => {
    if (!userId) {
      navigate("/");
    }
  }, [navigate, userId]);

  // Fetch notes from backend
  const fetchNotes = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:3000/notes/${userId}`);
      setList(response.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load notes");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (userId) {
      fetchNotes();
    }
  }, [userId]);

  // Add Note
  const onSubmitForm = async (e) => {
    e.preventDefault();
    if (!title || !desc) return alert("Please enter title & description");

    try {
      const response = await axios.post("http://localhost:3000/notes/create", {
        userId,
        title,
        desc
      });
      setList((prev) => [...prev, response.data]);
      setTitle('');
      setDesc('');
    } catch (err) {
      console.error(err);
      alert("Failed to add note");
    }
  };

  // Update Note
  const handleUpdate = async (id, newTitle, newDesc) => {
    try {
      const response = await axios.put(`http://localhost:3000/notes/${id}`, {
        title: newTitle,
        desc: newDesc
      });
      setList((prev) =>
        prev.map((item) => (item._id === id ? response.data : item))
      );
    } catch (err) {
      console.error(err);
      alert("Failed to update note");
    }
  };

  // Delete Note
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/notes/${id}`);
      setList((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete note");
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("userId");
    navigate("/");
  };

  return (
    <div className="notes-container">
      <div className="notes-navbar">
        <h1 className="notes-heading">My Notes</h1>
        <button onClick={handleLogout} className="notes-logout-btn">Logout</button>
      </div>

      <form className="notes-form" onSubmit={onSubmitForm}>
        <input
          type="text"
          className="notes-input"
          placeholder="Enter The Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          rows='6'
          className="notes-textarea"
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        ></textarea>
        <button type="submit" className="notes-add-btn">Add</button>
      </form>

      {loading ? (
        <p>Loading notes...</p>
      ) : (
        <div>
          {list.map((note) => (
            <NotesList
              key={note._id}
              details={note}
              onDelete={handleDelete}
              onUpdate={handleUpdate}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Notes;

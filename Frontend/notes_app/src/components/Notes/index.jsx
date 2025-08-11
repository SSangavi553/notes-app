import { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import NotesList from '../NotesList'
import './index.css';

const Notes = () => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [list, setList] = useState([]);

  const changeTitle = (e) => setTitle(e.target.value);
  const changeDesc = (e) => setDesc(e.target.value);

useEffect(() => {
  console.log(list); 
}, [list]);

const handleDelete = (id) => {
  setList(prev => prev.filter(item => item.id !== id))
}

const handleUpdate = (id, newTitle, newDesc) => {
  setList(prev =>
    prev.map(item =>
      item.id === id ? { ...item, title: newTitle, desc: newDesc } : item
    )
  )
}
  const onSubmitForm = (e) => {
    e.preventDefault();
    if(title==="")
        {
            return alert("Enter The Title")
        } 
    if(desc ==="")
    {
        return alert('Enter The Description')
    }
    const newItem = {
      id: uuidv4(),
      title,
      desc
    };
    setList(prev => [...prev, newItem]);
    setTitle('');
    setDesc('');
  };

  return (
    <div className="notes-container">
      <div className="notes-navbar">
        <h1 className="notes-heading">My Notes</h1>
        <Link to="/login" className="notes-logout-btn">Logout</Link>
      </div>

      <form className="notes-form" onSubmit={onSubmitForm}>
        <input
          type="text"
          className="notes-input"
          placeholder="Enter The Title"
          name="title"
          value={title}
          onChange={changeTitle}
        />
        <textarea
          rows='6'
          className="notes-textarea"
          placeholder="Description"
          name='description'
          value={desc}
          onChange={changeDesc}
        ></textarea>
        <button type="submit" className="notes-add-btn">Add</button>
      </form>
      <div>
  {list.map(each => (
    <NotesList
      key={each.id}
      details={each}
      onDelete={handleDelete}
      onUpdate={handleUpdate}
    />
  ))}
</div>

    </div>
  );
};

export default Notes;

import "./Todo.css";
import { useEffect, useState } from "react";
import fetchWithAuth from "./utils/api";

export default function Todo() {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [inputtext, setInputtext] = useState("");
  const [notes, setNotes] = useState([]);

  // load notes on mount
  useEffect(() => {
    fetchWithAuth("http://localhost:3000/notes").then((data) => setNotes(data));
  }, []);

  const refreshNotes = () => {
    fetchWithAuth("http://localhost:3000/notes").then((data) => setNotes(data));
  };

  const handleClick = (e) => {
    e.preventDefault();
    if (!inputtext.trim()) return;

    fetchWithAuth("http://localhost:3000/notes/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: inputtext }),
    }).then(refreshNotes);

    setInputtext("");
  };

  const handleDelete = (id) => {
    fetchWithAuth(`http://localhost:3000/notes/delete/${id}`, {
      method: "DELETE",
    }).then(refreshNotes);
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setEditText(note.content);
  };

  const saveEdit = (id) => {
    fetchWithAuth(`http://localhost:3000/notes/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: editText }),
    }).then(() => {
      refreshNotes();
      setEditingId(null);
      setEditText("");
    });
  };

  const handleCheck = (id, status) => {
    const newStatus = !status;
    fetchWithAuth(`http://localhost:3000/notes/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: newStatus }),
    }).then(refreshNotes);
  };

  return (
    <div className="Todo">
      <form className="note-form">
        <h1>To-Do List For Naima</h1>
        <input
          className="note-input"
          type="text"
          placeholder="Enter note"
          onChange={(e) => setInputtext(e.target.value)}
          value={inputtext}
        />
        <button className="submit-btn" type="submit" onClick={handleClick}>
          Add Note
        </button>
      </form>

      <div className="todo-div">
        {notes.map((note) => (
          <div key={note.id} className="todo">
            <input
              type="checkbox"
              className="todo-checkbox"
              onChange={() => handleCheck(note.id, note.completed)}
              checked={note.completed}
            />
            {editingId === note.id ? (
              <div className="edit-mode">
                <input
                  className="edit-input"
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <div className="edit-btns">
                  <button onClick={() => saveEdit(note.id)}>Save</button>
                  <button onClick={() => setEditingId(null)}>Cancel</button>
                </div>
              </div>
            ) : (
              <>
                <div className="todo-content">
                  <p>{note.content}</p>
                </div>
                <div className="todo-btns">
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(note.id)}
                  >
                    Delete
                  </button>
                  <button className="edit-btn" onClick={() => startEdit(note)}>
                    Edit
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

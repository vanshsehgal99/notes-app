import React, { useState, useEffect } from "react";

const App = () => {
  const [heading, setHeading] = useState("");
  const [details, setDetails] = useState("");
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Load notes from localStorage on mount
  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Save notes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addOrUpdateNote = (e) => {
    e.preventDefault();

    if (heading.trim() === "" || details.trim() === "") {
      alert("Please fill in both heading and details");
      return;
    }

    if (editingId) {
      setNotes(
        notes.map((note) =>
          note.id === editingId
            ? {
                ...note,
                heading,
                details,
                updatedAt: new Date().toLocaleString(),
              }
            : note
        )
      );
      setEditingId(null);
    } else {
      const newNote = {
        id: Date.now(),
        heading,
        details,
        createdAt: new Date().toLocaleString(),
        updatedAt: new Date().toLocaleString(),
      };
      setNotes([newNote, ...notes]);
    }

    setHeading("");
    setDetails("");
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
    setEditingId(null);
  };

  const editNote = (note) => {
    setHeading(note.heading);
    setDetails(note.details);
    setEditingId(note.id);
    window.scrollTo(0, 0);
  };

  const cancelEdit = () => {
    setHeading("");
    setDetails("");
    setEditingId(null);
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.heading.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.details.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <div className="header">
        <h1>📝 SnapNote</h1>
        <p className="note-count">
          {notes.length} {notes.length === 1 ? "note" : "notes"}
        </p>
      </div>

      <div className="form-section">
        <form className="note-form" onSubmit={addOrUpdateNote}>
          <div className="inner-container">
            <input
              type="text"
              placeholder="Enter Notes Heading"
              value={heading}
              onChange={(e) => setHeading(e.target.value)}
              className="input-heading"
            />
            <textarea
              placeholder="Write details"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="input-details"
              rows="4"
            />
            <div className="button-group">
              <button type="submit" className="btn-add">
                {editingId ? "✏️ Update Note" : "➕ Add Note"}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={cancelEdit}
                ></button>
              )}
            </div>
          </div>
        </form>
      </div>

      <div className="search-section">
        <input
          type="text"
          placeholder="🔍 Search notes..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="notes-container">
        {filteredNotes.length === 0 ? (
          <div className="empty-state">
            <p className="empty-message">
              {searchTerm
                ? "❌ No notes found"
                : "📭 No notes yet. Create one to get started!"}
            </p>
          </div>
        ) : (
          <div className="notes-grid">
            {filteredNotes.map((note) => (
              <div key={note.id} className="note-card">
                <div className="note-header">
                  <h3>{note.heading}</h3>
                  <div className="note-actions">
                    <button
                      className="btn-edit"
                      onClick={() => editNote(note)}
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => deleteNote(note.id)}
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
                <p className="note-details">{note.details}</p>
                <div className="note-meta">
                  <small>Created: {note.createdAt}</small>
                  {note.updatedAt !== note.createdAt && (
                    <small>Updated: {note.updatedAt}</small>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <footer className="app-footer">
        <div className="footer-content">
          <p>© 2026 SnapNote - All Rights Reserved</p>
          <p className="footer-subtitle">
            Keep your thoughts organized and accessible
          </p>
          <p className="footer-credits">
            Made by Vansh Sehgal
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;

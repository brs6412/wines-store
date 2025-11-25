import React, { useState } from 'react';

const TastingNoteForm = ({ onAddNote }) => {
  const [note, setNote] = useState({ wine: '', rating: 5, notes: '' });

  const handleSubmit = () => {
    if (note.wine && note.notes) {
      onAddNote(note);
      setNote({ wine: '', rating: 5, notes: '' });
    }
  };

  return (
    <div className="content-card">
      <h2>Add Tasting Note</h2>
      <div className="form">
        <div className="form-group">
          <label>Wine Name</label>
          <input
            type="text"
            value={note.wine}
            onChange={(e) => setNote({ ...note, wine: e.target.value })}
            placeholder="e.g., Château Margaux 2015"
          />
        </div>
        <div className="form-group">
          <label>Rating: {note.rating}/5</label>
          <input
            type="range"
            min="1"
            max="5"
            value={note.rating}
            onChange={(e) => setNote({ ...note, rating: parseInt(e.target.value) })}
          />
        </div>
        <div className="form-group">
          <label>Tasting Notes</label>
          <textarea
            value={note.notes}
            onChange={(e) => setNote({ ...note, notes: e.target.value })}
            rows="4"
            placeholder="Describe the aroma, flavor, body, finish..."
          />
        </div>
        <button onClick={handleSubmit} className="btn-primary">
          Save Tasting Note
        </button>
      </div>
    </div>
  );
};

export default TastingNoteForm;

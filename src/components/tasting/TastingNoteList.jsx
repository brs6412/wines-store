import React from 'react';

const TastingNoteList = ({ notes }) => {
  if (notes.length === 0) {
    return null;
  }

  return (
    <div className="content-card">
      <h3>Your Tasting Journal</h3>
      <div className="tasting-list">
        {notes.map((note, index) => (
          <div key={index} className="tasting-note">
            <div className="tasting-note-header">
              <h4>{note.wine}</h4>
              <div className="rating">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < note.rating ? 'star-filled' : 'star-empty'}>
                    ★
                  </span>
                ))}
              </div>
            </div>
            <p className="tasting-date">{note.date}</p>
            <p className="tasting-text">{note.notes}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TastingNoteList;

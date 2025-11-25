import React from 'react';
import TastingNoteForm from './TastingNoteForm';
import TastingNoteList from './TastingNoteList';

const TastingTab = ({ tastingNotes, onAddNote }) => {
  return (
    <div>
      <TastingNoteForm onAddNote={onAddNote} />
      <TastingNoteList notes={tastingNotes} />
    </div>
  );
};

export default TastingTab;

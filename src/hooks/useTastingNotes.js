import { useState, useEffect } from 'react';
import { storage, STORAGE_KEYS } from '../utils/storage';

export const useTastingNotes = () => {
    // Initialize notes from localStorage on mount
    const [tastingNotes, setTastingNotes] = useState(() => {
        const savedNotes = storage.get(STORAGE_KEYS.TASTING_NOTES);
        return savedNotes || [];
    });

    // Save notes to localStorage whenever they change
    useEffect(() => {
        storage.set(STORAGE_KEYS.TASTING_NOTES, tastingNotes);
    }, [tastingNotes]);

    /**
     * Add new tasting note
     */
    const addTastingNote = (note) => {
        const newNote = {
            ...note,
            id: Date.now(), // Unique ID
            date: new Date().toLocaleDateString(),
            timestamp: Date.now()
        };
        setTastingNotes(prevNotes => [...prevNotes, newNote]);
        return newNote;
    };

    /**
     * Update existing tasting note
     */
    const updateTastingNote = (id, updates) => {
        setTastingNotes(prevNotes =>
            prevNotes.map(note =>
                note.id === id ? { ...note, ...updates, updatedAt: Date.now() } : note
            )
        );
    };

    /**
     * Remove tasting note by ID
     */
    const removeTastingNote = (id) => {
        setTastingNotes(prevNotes => prevNotes.filter(note => note.id !== id));
    };

    /**
     * Clear all tasting notes
     */
    const clearTastingNotes = () => {
        setTastingNotes([]);
    };

    /**
     * Get notes for a specific wine
     */
    const getNotesByWine = (wineName) => {
        return tastingNotes.filter(note => 
            note.wine.toLowerCase().includes(wineName.toLowerCase())
        );
    };

    /**
     * Get notes sorted by date (newest first)
     */
    const getSortedNotes = () => {
        return [...tastingNotes].sort((a, b) => b.timestamp - a.timestamp);
    };

    return { 
        tastingNotes, 
        addTastingNote,
        updateTastingNote,
        removeTastingNote, 
        clearTastingNotes,
        getNotesByWine,
        getSortedNotes
    };
};

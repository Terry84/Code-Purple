import AsyncStorage from '@react-native-async-storage/async-storage';
import { encrypt, decrypt } from '../utils/encryption';

const NOTES_KEY = 'evidence_locker_notes';
const REMINDERS_KEY = 'evidence_locker_reminders';
const SCREENSHOTS_KEY = 'evidence_locker_screenshots';

const saveNote = async (note) => {
  try {
    const notes = await getNotes();
    const index = notes.findIndex(n => n.id === note.id);
    if (index !== -1) {
      notes[index] = note;
    } else {
      notes.push(note);
    }
    const encryptedNotes = notes.map(n => ({
      ...n,
      content: encrypt(n.content),
    }));
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(encryptedNotes));
  } catch (error) {
    throw new Error('Failed to save note');
  }
};

const getNotes = async () => {
  try {
    const notesJson = await AsyncStorage.getItem(NOTES_KEY);
    if (!notesJson) return [];
    const encryptedNotes = JSON.parse(notesJson);
    return encryptedNotes.map(n => ({
      ...n,
      content: decrypt(n.content),
    }));
  } catch {
    return [];
  }
};

const deleteNote = async (id) => {
  try {
    const notes = await getNotes();
    const filteredNotes = notes.filter(n => n.id !== id);
    const encryptedNotes = filteredNotes.map(n => ({
      ...n,
      content: encrypt(n.content),
    }));
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(encryptedNotes));
  } catch (error) {
    throw new Error('Failed to delete note');
  }
};

export default {
  saveNote,
  getNotes,
  deleteNote,
};

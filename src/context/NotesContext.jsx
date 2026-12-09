import {useState, useEffect, createContext} from "react";

export const NotesContext = createContext();

export const NotesProvider = ({children}) => {
    const [noteItems, setNoteItems] = useState(() => {
        // if saved notes exist in localStorage, return them, otherwise return an empty array
        const savedNotes = localStorage.getItem("notes");
        if (savedNotes) {
            // convert the saved string into an array
            return JSON.parse(savedNotes);
        } else {
            return [];
        }
    });

    // save notes to localStorage whenever noteItems changes
    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(noteItems));
    }, [noteItems]);

    function createNote(title = "", content = ""){
        // create new note object
        const newNote = {
            id: crypto.randomUUID(),
            title: title,
            content: content,
            updatedAt: Date.now()
        }

        setNoteItems((currentNotes) => {
            return [ ...currentNotes, newNote]
        })
         return newNote.id;

    }
    // updating note
    function updateNote(id, changes){
        setNoteItems((currentNotes) => {
            return currentNotes.map(note => {
                if (note.id === id) {
                    return { ...note, ...changes, updatedAt: Date.now() };
                }
                return note;
            });
        })
    }
    // deleting 1 note
    function deleteNote(id){
        setNoteItems((currentNotes) => {
            return currentNotes.filter(note => note.id !== id);
        })
    }
    // deleting all notes
    function deleteAllNotes(){
        setNoteItems([]);
    }
    return (
        <NotesContext.Provider value={{
            noteItems, 
            createNote, 
            updateNote, 
            deleteNote,
            deleteAllNotes
        }}>
            {children}
        </NotesContext.Provider>
    )
}
    
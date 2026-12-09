import {useContext} from 'react';
import {NotesContext} from '../context/NotesContext.jsx';
import {Link, useParams, useNavigate} from 'react-router-dom';

function NoteEditor() {
    const {noteItems, updateNote, deleteNote} = useContext(NotesContext);
    const {noteId} = useParams();
    const navigate = useNavigate();

    const note = noteItems.find(item => {
        return item.id === noteId;
        }
    );
    if (!note) {
            return (
                <div>
                    <h2>Note not found</h2>
                    <Link to="/">Go back to home</Link>
                </div>
            )
    }

    function handleDeleteNote(){
        deleteNote(noteId);
        navigate('/');
    }
    return (
        <div className="flex flex-col gap-4 w-full">
            <input
                type="text"
                value={note.title}
                onChange={(e) => updateNote(noteId, {title:e.target.value})}
                className="text-3xl font-bold w-full p-2 border-b border-gray-300 dark:border-gray-600 outline-none focus:border-blue-500 dark:text-white"
            />
            <textarea
                placeholder="Write your note here..."
                onChange={(e) => updateNote(noteId, {content:e.target.value})}
                value={note.content}
                className="w-full min-h-96 p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-base leading-relaxed focus:outline-blue-500 dark:text-white"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400">
                Last updated: {new Date(note.updatedAt).toLocaleString()}
            </p>
            <button onClick={handleDeleteNote} className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600">
                Delete Note
            </button>
        </div>
    )
}

export default NoteEditor;
    

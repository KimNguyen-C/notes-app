import {useContext, useState} from 'react';
import {NotesContext} from '../context/NotesContext.jsx';
import {NavLink, useNavigate} from 'react-router-dom';


function NoteList() {
    const {noteItems, createNote} = useContext(NotesContext);
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    function handleCreateNote() {
        const id = createNote();
        navigate(`/notes/${id}`);
    }

    async function handleCreateQuote() {
        setLoading(true);
        setError(null);
        
        try{
            const response = await fetch('https://dummyjson.com/quotes/random');

            if (!response.ok) {
                throw new Error('Failed to fetch quote');
                // this to ensure that we do not proceed to the next line if the response is not ok
            }

            const data = await response.json();
            
            const id = createNote(data.author, data.quote);
            navigate(`/notes/${id}`);
            
        } catch (error) {

            setError('Failed to fetch quote');

        }finally {

            setLoading(false);

        }
    }
    
    const filteredNotes = noteItems.filter(note => {
        return (
            note.title.toLowerCase().includes(search.toLowerCase()) ||
            note.content.toLowerCase().includes(search.toLowerCase())
        )
    })

    return (
        <aside className="flex flex-col gap-4">
            <h1 className="text-2xl font-bold">Notes</h1>
            <button onClick={handleCreateNote}
            className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700">Create Note</button>
            <button onClick={handleCreateQuote} disabled={loading}
            className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 p-2 rounded-lg cursor-pointer disabled:opacity-50">
                {loading ? 'Loading...' : 'Create Note from Quote'}
            </button>
            {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">{error}</p>}
            
            <input
                type="text"
                placeholder="Search notes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-blue-500"
            />

            {/* noteItems -> all existing notes
            filteredNotes -> notes that match the search criteria
            */}

            {filteredNotes.length === 0 && (
                <p>No notes found</p>
            )}
            {noteItems.length > 0 && filteredNotes.length === 0 &&(
                <p>No notes match your search</p>
            )}
            {filteredNotes.length > 0 && (
                <p className="text-sm text-gray-500">
                    {filteredNotes.length} note{filteredNotes.length > 1 ? 's' : ''} found
                </p>
            )}

            {filteredNotes.map(note => (
        <NavLink
            key={note.id}
            to={`/notes/${note.id}`}
            className={({isActive}) =>
    isActive
        ? "block p-3 rounded-lg bg-blue-100 border border-blue-500 dark:bg-blue-900 dark:border-blue-400"
        : "block p-3 rounded-lg bg-white border border-gray-200 hover:bg-gray-200 dark:bg-gray-700 dark:border-gray-600 dark:hover:bg-gray-600"
}
        >
            <h3 className="font-bold">{note.title || 'Untitled Note'}</h3>
            <p className="text-sm text-gray-500 break-words">{note.content.slice(0, 100) || 'No content'}</p>
        </NavLink>
            ))}

        </aside>
    )


}
export default NoteList;
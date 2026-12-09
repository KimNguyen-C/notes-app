import {Route, Routes} from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import NoteEditor from './pages/NoteEditor.jsx';
import NotFound from './pages/NotFound.jsx';
import Settings from './pages/Settings.jsx';


function App() {
  return(
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/notes/:noteId" element={<NoteEditor />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />

      </Route>
    </Routes>
  )
}

export default App;
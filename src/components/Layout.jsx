import { Outlet, NavLink } from 'react-router-dom';
import NoteList from './NoteList.jsx';
import {useContext} from 'react';
import {ThemeContext} from '../context/ThemeContext.jsx';


function Layout() {
    const {theme} = useContext(ThemeContext);
    return (
        <div
        className={`${theme} flex flex-col md:flex-row min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100`}>
            <div   
            className="w-full md:w-80 shrink-0 bg-gray-100 dark:bg-gray-800 p-4 border-r border-gray-200 dark:border-gray-700">
            <NavLink
             to="/settings"
             className="block bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-lg p-2 text-center mb-4" >
                Settings
            </NavLink>
            <NoteList />
            </div>

            <main className="flex-1 min-w-0 p-6 bg-white dark:bg-gray-900">
                <Outlet />
            </main>
            
        </div>
    )
}
export default Layout;
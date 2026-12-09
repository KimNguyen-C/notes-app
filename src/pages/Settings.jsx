import {useContext} from 'react';
import {ThemeContext} from '../context/ThemeContext.jsx';

function Settings() {
    const {theme, toggleTheme} = useContext(ThemeContext);
    return (
        <div className="flex flex-col gap-6 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h2>
            <div className="flex flex-col gap-3 border border-gray-200 dark:border-gray-700 rounded-xl p-5 bg-gray-50 dark:bg-gray-800">
                <label
                className="font-medium text-gray-700 dark:text-gray-200"
                 htmlFor="theme-toggle">Theme:</label>
                <button 
                className="bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-500 px-4 py-2 rounded-lg cursor-pointer"
                 id="theme-toggle" onClick={toggleTheme}>
                    {theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
                </button>
            </div>
            <div
             >
                <button
                className="bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900 dark:text-red-200 dark:hover:bg-red-800 px-4 py-2 rounded-lg cursor-pointer"
                 onClick={() => {
                    if (window.confirm("Are you sure you want to delete all notes?")) {
                        localStorage.removeItem("notes");
                        window.location.reload();
                    }
                }}>
                    Delete All Notes
                </button>
            </div>
        </div>
    )
}
export default Settings;


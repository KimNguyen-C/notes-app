import {useState, useEffect, createContext} from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({children}) => {
    const savedTheme = localStorage.getItem("theme");
    const [theme, setTheme] = useState(savedTheme || "light");

    function toggleTheme() {
        setTheme((prevTheme) => {
             return prevTheme === "light" ? "dark" : "light";
        })
    }

    useEffect(() => {
        localStorage.setItem("theme", theme);
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Header()
{
    const {theme , toggleTheme} = useContext(ThemeContext);

    return(
        <div className="flex items-center justify-between mb-6">
            <h1 className="text-4xl font-bold ">Productivity Dashboard</h1>
            <button onClick={toggleTheme} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition">
                {theme === "Dark"? " Light": " Dark"}
            </button>
        </div>
    )
}
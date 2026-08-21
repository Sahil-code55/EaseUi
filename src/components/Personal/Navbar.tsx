import { toggleTheme } from "@/features/ThemeSlice";
import { Moon, Search, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { Loader } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { mode } = useSelector(
    (state: { theme: { mode: string } }) => state.theme
  );
  console.log("this is theme->", mode);

  return (
    <nav className="h-20 w-full flex items-center justify-between px-8">
      <div className="flex items-center gap-10">
        <h1
          onClick={() => navigate("/")}
          className="font-bold text-2xl cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="items-center flex justify-center  text-white rounded-xl p-1.5 bg-gradient-to-br from-purple-700 via-blue-500 to-sky-700 ">
            <Loader />
            </div>
            
               EaseUi
          </div>
        
        </h1>

        <div className="hidden sm:flex items-center bg-transparent rounded-md px-3 py-1.5 shadow-xs shadow-gray-300 dark:shadow-none border border-gray-200 dark:border-zinc-800">
          <Search size={18} className="text-gray-500 dark:text-zinc-400" />
          <input
            type="text"
            placeholder="Search components"
            className="ml-2 bg-transparent outline-none text-sm text-gray-700 dark:text-zinc-200 placeholder-gray-400 dark:placeholder-zinc-500"
          />
        </div>
      </div>

      <ul className="hidden md:flex items-center gap-6 text-gray-500 dark:text-zinc-400">

        <li
          onClick={() => navigate("components")}
          className="cursor-pointer hover:text-blue-400 dark:hover:text-blue-400">
          Components
        </li>

        <li
        onClick={()=> navigate("about")}
        className="cursor-pointer hover:text-blue-400 dark:hover:text-blue-400">
        About
        </li>

        <li 
         onClick={()=> navigate("templates")}
        className="cursor-pointer hover:text-blue-400 dark:hover:text-blue-400">
        Templates
        </li>

        {mode === "dark" && (
          <li
            className="cursor-pointer p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => dispatch(toggleTheme())}
          >
            <Sun size={20} className="text-yellow-400" />
          </li>
        )}
        {mode === "light" && (
          <li
            className="cursor-pointer p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => dispatch(toggleTheme())}
          >
            <Moon size={20} className="text-gray-600 dark:text-gray-400" />
          </li>
        )}
      </ul>

      {/* Mobile Hamburger */}
      <button className="md:hidden text-gray-700 dark:text-zinc-200">☰</button>
    </nav>
  );
};

export default Navbar;

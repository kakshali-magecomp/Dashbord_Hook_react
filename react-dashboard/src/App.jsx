import { useState, useEffect, useMemo, useCallback } from "react";
import Header from './components/Header';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import { ThemeContext } from "./context/ThemeContext";

export default function App()
{
  const [theme, setTheme] = useState("Light");

  const [todos, setTodos] = useState(() => {
  try {
    const savedTodos = localStorage.getItem("todos");
    const parsed = savedTodos ? JSON.parse(savedTodos) : [];
    return Array.isArray(parsed) ? parsed : [];  // make sure it's always an array
  } catch (e) {
    return [];  //handle JSON
  }
});
  const [search , setsearch] = useState(""); // search state

  //save todo to local storage
  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(todos));
  },[todos]);

  //togol theme
  function toggleTheme(){
    setTheme(
      theme==="Light"?"Dark":"Light"
    );
  }

  //usecallback
  const addTodo = useCallback((text) => {
    const newTodo = {
      id: Date.now(), 
      text,
      completed: false,
    };
    setTodos((prev) => [...prev, newTodo]);
  }, []);

  //delete Todo
  const deleteTodo = useCallback((id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id)); //keep this on todo if id does not match which i want to delete
  }, []);

  //complte toggal
  const toggolTodo = useCallback((id)=>{
    setTodos((prev)=>
      prev.map((todo)=>
        todo.id === id?
      {...todo,completed: !todo.completed,}:todo //...todo means copy everything from the todo (id, text, completed) and then only change the completed value:
      )
  );
  },[]);

  //use Memo
  const filterTodo = useMemo(()=>{
    return todos.filter((todo) =>
      todo.text
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  },[todos,search]);


  return(

    <ThemeContext.Provider value={{theme , toggleTheme}}>

      <div className={`min-h-screen transition-all duration-500 p-5
        ${
          theme === "Dark"
             ? "bg-black text-white"
             : "bg-white text-black"
        }
        `}>

          <div className="max-w-2xl mx-auto">
              <Header />
              <TodoForm
                addTodo={addTodo}
                search={search}
                setSearch={setsearch}/>

              <TodoList
              todos={filterTodo}
              deleteTodo={deleteTodo}
              toggolTodo={toggolTodo}/>
          </div>
      </div>

    </ThemeContext.Provider>

  )
}
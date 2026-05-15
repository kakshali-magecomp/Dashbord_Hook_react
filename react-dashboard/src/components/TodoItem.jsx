export default function TodoItem({todo,deleteTodo,toggleTodo,}) {

  return (
    <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-lg flex items-center justify-between hover:scale-105 transition-all duration-300">

      <p onClick={() => toggleTodo(todo.id)} className={`cursor-pointer text-lg text-black
        ${
          todo.completed
            ? "line-through text-gray-400"
            : ""
        }
        
        `}>
        {todo.text}
      </p>

      <button onClick={() => deleteTodo(todo.id)} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg">
        Delete
      </button>
    </div>
  );
}
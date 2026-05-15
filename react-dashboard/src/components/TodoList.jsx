import TodoItem from "./TodoItem";

export default function TodoList({todos,deleteTodo,toggleTodo,}) {

  return (

    <div className="space-y-4">

      {todos.length === 0 ? (

        <p className="text-center text-gray-500">
          No tasks found
        </p>

      ) : (

        todos.map((todo) => (

          <TodoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleTodo={toggleTodo}
          />

        ))

      )}

    </div>
  );
}
import { useRef , useState } from "react";
export default function TodoForm({addTodo,search,setSearch})
{
    const [text, setText] = useState("");
    //use ref
    const inputRef = useRef();
    function handlesubbmit(e){
        e.preventDefault();
        if(text.trim()=="")return;
        addTodo(text);
        setText("");

        inputRef.current.focus();
    }

    return(
            <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-lg mb-6 transition-all duration-300">
                <form onClick={handlesubbmit} className="flex gap-3 mb-4">
                    <input ref={inputRef} type="text" placeholder="Add..." value={text} onChange={(e)=>setText(e.target.value)}
                    className="flex-1 border p-3 rounded-lg outline-none text-black"/>

                    <button className="bg-green-500 hover:bg-green-600 text-white px-5 rounded-lg transition">Add</button>
                </form>
                <input type="text" placeholder="search here..." value={search} onChange={(e)=>setSearch(e.target.value)}
                 className="w-full border p-3 rounded-lg outline-none text-black"/>
            </div>
    )
}
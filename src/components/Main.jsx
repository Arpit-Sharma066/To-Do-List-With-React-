import React, { useState, useEffect } from "react";
import { RiDeleteBin5Fill } from "react-icons/ri";

const Main = () => {
    const [todo, setTodo] = useState("");
    const [todos, setTodos] = useState([]);

    useEffect(() => {
        let todoString = localStorage.getItem("todos");
        if (todoString) {
            let todos = JSON.parse(todoString);
            setTodos(todos);
        }
    }, []);

    const saveToLS = (items) => {
        localStorage.setItem("todos", JSON.stringify(items));
    };

    const AddTask = () => {
        if (todo.trim() !== "") {
            const newTodos = [...todos, todo];
            setTodos(newTodos);
            setTodo("");
            saveToLS(newTodos);
        }
    };

    const DeleteTask = (index) => {
        const newTodo = [...todos];
        newTodo.splice(index, 1);
        setTodos(newTodo);
        saveToLS(newTodo);
    };

    return (
        <main className="flex justify-center px-4">
            <div className="p-4 bg-[#d7d7d7] w-full md:w-[60vw] lg:w-[40vw] h-[85vh] rounded-[10px] shadow-md">
                <h3 className="text-center font-bold text-[17px] mb-2">
                    iTask - Manage your todos at one place
                </h3>
                <h2 className="font-bold mb-5 mt-4">Add a Todo</h2>
                <div className="mt-5">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3">
                        <input
                            type="text"
                            value={todo}
                            onChange={(e) => setTodo(e.target.value)}
                            placeholder="Enter Your Task here"
                            className="w-full sm:w-[70%] bg-white rounded-3xl p-2 mb-2 sm:mb-0"
                        />
                        <button
                            type="submit"
                            onClick={AddTask}
                            className="bg-purple-700 p-2 sm:w-[30%] text-white text-[14px] font-semibold rounded-2xl hover:bg-purple-950"
                        >
                            Add
                        </button>
                    </div>

                    <ul className="list h-[60vh] overflow-auto mt-4">
                        {todos.length === 0 && (
                            <div className="m-7 font-semibold">
                                Sorry, There Is No Task To-Do "😞"
                            </div>
                        )}
                        {todos.map((item, index) => (
                            <li className="flex justify-between items-center my-2 md:w-[40vw]" key={index}>
                                <span className="break-words">{item}</span>
                                <button
                                    type="button"
                                    onClick={() => DeleteTask(index)}
                                    className="bg-purple-700 p-2 text-white rounded-[6px] cursor-pointer hover:bg-purple-950"
                                >
                                    <RiDeleteBin5Fill />
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </main>

    );
};

export default Main;

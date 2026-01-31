import "./TodoList.css";
import { useState } from "react";
import { v4 as uuid } from "uuid";


export default function TodoList() {
    const [todos, setTodos] = useState([]);
    const [newTodo, setNewTodo] = useState("");

    const addNewTask = () => {
        if (newTodo.trim() === "") return;
        setTodos([...todos, { task: newTodo, id: uuid(), done: false }]);
        setNewTodo("");
    };

    const updateTodoValue = (event) => {
        setNewTodo(event.target.value);
    };

    const deletetodo = (id) => {
        const newTodoList = todos.filter((todo) => (todo.id != id));

        setTodos(newTodoList);
    }

    const doneTodo = (id) => {
        setTodos(prevTodos =>
            prevTodos.map(todo =>
                todo.id === id
                    ? { ...todo, done: !todo.done }
                    : todo
            )
        );
    };


    return (
        <>
            <div className="todoForm">
                <input
                    type="text"
                    placeholder="add a task"
                    value={newTodo}
                    onChange={updateTodoValue}
                />
                <button onClick={addNewTask}>Add</button>
            </div>

            <div className="tasks">
                <h3>Tasks to do</h3>
                <ul>

                    {
                        todos.map((todo) => (
                            <div className="taskLi" key={todo.id}>
                                <li>
                                    {todo.done ? <strike>{todo.task}</strike> : todo.task}
                                </li>
                                <button className="deleteBtn" onClick={() => deletetodo(todo.id)}>Delete</button>
                                <button className="doneBtn" onClick={() => doneTodo(todo.id)}>Done</button>
                            </div>
                        ))
                    }

                </ul>
            </div>
        </>
    );
}

import { useState } from "react";
import "./todolist.css"
import { FaPen, FaTrash, FaCheck } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";


function TodoList({ todoObject, setTodoObject }) {


    const [modificationId, setModificationId] = useState(0);
    const [modifyForm, setmodifyForm] = useState("");

    const handleModifyFormOnChange = (e) => {
        if (e.target.value.length > 25) {
            return;
        }
        setmodifyForm(e.target.value);
    }

    const handleCompleteOnChange = (e, todoId) => {
        setTodoObject((prev) => ({
            ...prev,
            todos: prev.todos.map(todo => {
                if (todo.id === todoId) {
                    return {
                        ...todo,
                        isComplete: e.target.checked,
                    }
                }
                return todo;
            })
        }))
    }

    const handleDeleteOnClick = (todoId) => {
        setTodoObject((prev) => ({
            ...prev,
            todos: prev.todos.filter(todo => todo.id !== todoId),
        }));
    }

    const handleEditOnClick = (todoId) => {
        setModificationId(todoId);
        setmodifyForm(todoObject.todos.find(todo => todo.id === todoId).content);

    }

    const handleEditCloseOnClick = () => {
        setModificationId(0);
    }

    const handleEditCheckOnClick = () => {
        setTodoObject((prev) => ({
            ...prev,
            todos: prev.todos.map(todo => {
                if (todo.id === modificationId) {
                    return {
                        ...todo,
                        content: modifyForm,
                    }
                }
                return todo;
            })
        }))
        setModificationId(0);
    }

    return <ul className="todo-list">
        {
            todoObject.todos.map(todo => (
                <li key={todo.id}>
                    {modificationId !== todo.id
                        ? <label>
                            <input type="checkbox" checked={todo.isComplete} onChange={(e) => handleCompleteOnChange(e, todo.id)} />
                            <p>{todo.content}</p>
                            <div>
                                <button onClick={() => handleEditOnClick(todo.id)}><FaPen /></button>
                                <button type="button" onClick={() => handleDeleteOnClick(todo.id)}><FaTrash /></button>
                            </div>
                        </label>
                        : <label>
                            <input type="text" value={modifyForm} onChange={handleModifyFormOnChange} />
                            <div className="confirm-buttons">
                                <button onClick={handleEditCheckOnClick}><FaCheck /></button>
                                <button><IoCloseSharp onClick={handleEditCloseOnClick}/></button>
                            </div>
                        </label>}
                </li>

            ))

        }

        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>

    </ul>
}

export default TodoList;
import { useState } from "react";
import "./todoheader.css"

function TodoHeader({ /*todoObject,*/ setTodoObject }) {

    const [todoForm, setTodoForm] = useState("");

    const handleTodoFormOnChange = (e) => {
        if (e.target.value.length > 25) {
            return;
        } else {
            setTodoForm(e.target.value);
        }
    };

    const handleSubmitOnClick = () => {
        // const newId = todoObj.lastId + 1;
        // const newTodo = {
        //     id: newId,
        //     content: todoForm,
        //     isComplete: false,
        // }
        // const newTodos = [...todoObj.todos, newTodo];

        // setTodoObj({
        //     lastId: newId,
        //     todos: newTodos,
        // });

        setTodoObject((prev) => ({
            lastId: prev.lastId + 1,
            todos: [...prev.todos, {
                id: prev.lastId + 1,
                content: todoForm,
                isComplete: false,
            }],
        }));
        setTodoForm("");

    }


    const handleTodoFormOnKeyDown = (e) => {
        console.log(e);
        if (e.key === "Enter") {
            handleSubmitOnClick();
        }
    }

    return (
        <div className="todo-header">
            <input
                type="text"
                placeholder="내용을 입력하세요."
                value={todoForm}
                onChange={handleTodoFormOnChange}
                onKeyDown={handleTodoFormOnKeyDown}
            />
            <button onClick={handleSubmitOnClick}>추가</button>
        </div>
    );
}

export default TodoHeader;
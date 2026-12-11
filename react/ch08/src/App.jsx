import { useState } from "react";
import "./app.css";
import Layout from "./components/Layout";
import TodoHeader from "./compone nts/TodoHeader";
import TodoList from "./components/TodoList";

function App() {

    // const [lastId,setLastId] = useState(1);
    // const[todos,setTodos] = useState([]);
    const [todoObject, setTodoObject] = useState({
        lastId: 0,
        todos: [],
    })

    console.log(todoObject)

    return <Layout>
        <TodoHeader setTodoObject={setTodoObject} />
        <TodoList todoObject={todoObject} setTodoObject={setTodoObject} />
    </Layout>
}

export default App;
import { useState } from "react";

function MultiInputSample(){
    
    const initValues = {
        username: "",
        password: "",
        name: "",
        email: "",
    }

    const [inputValues, setInputValues] = useState(initValues)
    
    const handleOnChange = (e) => {
        setInputValues({
            ...inputValues,
            [e.target.name]: e.target.value,
        });
    }
    
    return<>
    
    <input type="text" name="username" value={inputValues.username} onChange={handleOnChange}/>
    <input type="text" name="password" value={inputValues.password} onChange={handleOnChange}/>
    <input type="text" name="name" value={inputValues.name} onChange={handleOnChange}/>
    <input type="text" name="email" value={inputValues.email} onChange={handleOnChange}/>
    
    <button onClick={() => setInputValues(initValues)}>초기화</button>


    <ul>
        <li>username: {inputValues.username}</li>
        <li>password: {inputValues.password}</li>
        <li>name: {inputValues.name}</li>
        <li>email: {inputValues.email}</li>

    </ul>
    
    
    </>
}

export default MultiInputSample;
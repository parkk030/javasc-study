
import { useState } from 'react';
import { createRoot } from 'react-dom/client'
import InputSample from './inputSample';
import MultiInputSample from './MultiInputSample';
import App from './App';
import MultiInputSample3 from './MultiInputSample3';
import MultiInputSample4 from './MultiInputSample4';
import MultiInputSample2 from './MultiInputSample2';






createRoot(document.getElementById('root')).render(<MultiInputSample />)

function App4(){

    let nums = [10,20,30,40];

    nums = nums.map(n => {
        if(n===20){
            return 50;
        }
        return n;
    })


    return <>
    
    </>
}



function App2() {
    const [username, setUsername] = useState("test1234");
    const [password, setPassword] = useState("1234");


    const handleRestOnClick = () => {
        setUsername("test1234213");
        setPassword("1234123");
    }

    return <>
        {username}, {password}
        <button onClick={handleRestOnClick}>reset22222</button>
    </>
}






function App1() {

    let count = 0;
    const countState = useState(0);


    const [countValue, setCountValue] = useState(0)


    const handleUpOnclick = () => {
        count++;
        console.log(count);
    }

    const handleUpOnclick2 = () => {
        setCountValue(countValue + 1);
    }

    const handleUpOnclick3 = () => {
        setCountValue(countValue - 1);
    }

    const handleUpOnclick4 = (n) => {
        setCountValue(countValue + n);
    }

    console.log("함수 다시 호출??");

    return <>
        <h1>{count}</h1>
        <button onClick={handleUpOnclick}>+1</button>

        <h1>{countValue}</h1>
        <button onClick={handleUpOnclick2}>+1</button>
        <button onClick={handleUpOnclick3}>-1</button>
        <button onClick={() => handleUpOnclick4(1)}>+1</button>
        <button onClick={() => handleUpOnclick4(-1)}>-1</button>

    </>
}

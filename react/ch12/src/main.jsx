
import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client'


createRoot(document.getElementById('root')).render(<App/>
  
)

function App(){
  console.log("App 호출");
  const [a,setA] = useState(10);
  const [b,setB] = useState(30);
  const [c,setC] = useState(30);
  useEffect(()=>{console.log("app 마운트")});
  useEffect(()=>{console.log("app 마운트2")},[a,b]);
  useEffect(()=>{console.log("app 마운트3")},[]);

  return <>
  <button onClick={()=>setA(prev=>prev+1)}>A</button>
  <button onClick={()=>setB(prev=>prev+1)}>B</button>
  <button onClick={()=>setC(prev=>prev+1)}>C</button>
  <Box1>

  </Box1>
  <Box2>

  </Box2>
  </>
}

function Box1(){
  console.log("Box1 호출")
  
  const [b1,setB1] = useState(20);
  return <div>
    <button onClick={()=>setB1(b1+1)}>b1</button>
  </div>
}
function Box2(){
  console.log("Box2 호출")
  return <div></div>
}

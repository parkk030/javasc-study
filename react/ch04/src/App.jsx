import { Fragment } from "react";
import Main2 from "./Main2";
import Main3 from "./Main3";
import Main4 from "./Main4";

function App(){
    return <></>
}

export function App2(){
    return<Fragment>
        <h1>test</h1>
        <h2>test2</h2>
        <Main2 />
        <Main3 />
        <Main4 isShow={true} page={1}/>
    </Fragment>
}

export function App3(){
    return<></>
    
}



export default App;
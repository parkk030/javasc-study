import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')).render(App())

function App() {
    const a = <div></div>;
    const b = <input type="text" />

    const c =
        <div>
            <div></div>
            <div></div>
        </div>;

    const d = <div>
        {c}
    </div>
    const name = '김준일';
    const age = 33;
    const e = <div>
        {name}
        {age}
    </div>


    return <div>
        {a}
        {b}
        {c}
        {d}
        {e}
    </div>;
}
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

const main = <div></div>
const app = () => <div></div>

//컴포넌트
function App() {
    //jsx를 리턴하는 함수는 무조건 컴포넌트이다
    //컴포넌트는 함수로 정의하며 컴포넌트의 이름은 무조건 대문자로 시작한다.(파스칼표기)
    return <div></div>
    // <App></App> 같이 커스텀 태그로 사용가능
}

createRoot(document.getElementById('root')).render(<App></App>)

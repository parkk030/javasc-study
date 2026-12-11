
import { createRoot } from 'react-dom/client'


function App() {
  return <div>
    <Header n="10" n2="20" />
    <Main nums={[10, 20]} names={["123","12343"]}></Main>
    <footer phone={"010-123-123"} url={"http://www.naver.com"}></footer>
    <ParentBox childBox={<childBox></childBox>}></ParentBox>
  </div>
}

function Header(props) {
  console.log(props.n);
  console.log(props.n2);
  return <header></header>
}

function Main() {
  return <main>
    <input type="text" />
  </main>
}

function Footer({phone, url}) {
  const student = {
    name: "김준일",
    age: 33,
    address: "부산진구",

  }
  //구조분해
  //const name = student.name;
  //const age = student.age;
  //const address = student.address;
  const { name, address, age } = student;
  

  function ParentBox({ childBox }) {
    return <div>
      <h3>부모 박스</h3>
      {childBox}
    </div>
  }

  function ParentBox2({ children }) {

    return <div>
      <h3>부모 박스</h3>
      {children}
    </div>
  }

  function ChildBox() {
    <h3>자식 박스</h3>
  }
  const { name, age, adress } = student;
  const [size, color] = [30, 'red', 'vip'];
  console.log(size, color);


}

createRoot(document.getElementById('root')).render(App())//render에 jsx

/*

*/ 
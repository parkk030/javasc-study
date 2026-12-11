
import { useRef } from 'react';
import { createRoot } from 'react-dom/client'



createRoot(document.getElementById('root')).render(<App />)

function App() {

  const fileInputRef = useRef();

  const handleOnClick = () => {
    console.log(fileInputRef.current);
    fileInputRef.current.click();
  }



  return <>
    <input type="file" ref={fileInputRef} />
    <button onClick={handleOnClick}>첨부파일 불러오기</button>
  </>
}
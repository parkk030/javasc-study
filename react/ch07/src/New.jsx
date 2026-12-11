import { useState } from "react";

function New() {

    
    
    const initValues = {
        username: "",
        age: "",
        language: "",
        field: [],
        agree: false,
    }


    const [inputValues, setInputValues] = useState(initValues)

    const handleOnChange = (e) => {

        if (e.target.type === 'checkbox') {
            setInputValues({
                ...inputValues,
                field: e.target.checked ? [...inputValues.field, e.target.value] : inputValues.field.filter(f => f !== e.target.value),
            });
        } else {
            setInputValues({
                ...inputValues,
                [e.target.name]: e.target.value,
            });
        }
    }

    const handleAgreeCheck = (e) => {
        setInputValues({
            ...inputValues,
            agree: e.target.checked,
        })
    }

    const handleSendButtonOnClick = () => {
        console.log(inputValues);
        alert("이름 : " + inputValues.username +
            "\n나이 : " + inputValues.age +
            "\n주 사용 언어 : " + inputValues.language +
            "\n관심 분야 : " + inputValues.field);
    }

    const handleResetButtonOnClick = () => {
        setInputValues(initValues);

    }


    return <>
        <h1>개발자 커뮤니티 가입 설문</h1>
        <b>이름:</b>
        <input type="text" name="username" value={inputValues.username} onChange={handleOnChange} />
        <div>
            <b>나이대:</b>
            <select name="age" id="age" value={inputValues.age} onChange={handleOnChange}>

              
                <option value="">선택하세요</option>
                <option value="0~9">0~9</option>
                <option value="10~19">10~19</option>
                <option value="20~29">20~29</option>
                <option value="30~39">30~39</option>
                <option value="40~100">40~100</option>
            </select>
        </div>

        <div>
            <b>주 사용 언어</b>
        </div>

        <div>
            <input type="radio" name="language" value="Java" onChange={handleOnChange} /> <b>Java</b>
            <input type="radio" name="language" value="JavaScript" onChange={handleOnChange} /> <b>JavaScript</b>
            <input type="radio" name="language" value="Python" onChange={handleOnChange} /> <b>Python</b>
        </div>

        <div>
            <b>관심 분야(복수 선택)</b>
        </div>

        <div>
            <input type="checkbox" name="field" value="front" onChange={handleOnChange} /> <b>프론트엔드</b>
            <input type="checkbox" name="field" value="back" onChange={handleOnChange} /> <b>백엔드</b>
            <input type="checkbox" name="field" value="data" onChange={handleOnChange} /> <b>데이터베이스</b>
            <input type="checkbox" name="field" value="ai" onChange={handleOnChange} /> <b>AI</b>
        </div>
        <div>
            <input type="checkbox" onClick={handleAgreeCheck} /> <b>개인정보 수집에 동의합니다.</b>
        </div>
        <button onClick={handleSendButtonOnClick} disabled={!inputValues.agree}>제출</button>
        <button onClick={handleResetButtonOnClick}>초기화</button>



    </>
}


export default New;
import { useState } from "react";

function MultiInputSample4() {


    const [calcForms, setCalcForms] = useState([
        {
            name: "num1",
            checked: false,
            value: "",
        },
        {
            name: "num2",
            checked: false,
            value: "",
        },
        {
            name: "num3",
            checked: false,
            value: "",
        }
    ]);

    const [num,setNum] = useState(0);

    const handleOnChange = (e) => {
        const newCalcForm = calcForms.map(form => {
            if (form.name === e.target.name) {
                return {
                    ...form,
                    checked: e.target.checked,
                }
            }
            return form
        });
        setCalcForms(newCalcForm);
    }

    const handleInputNum = (e) => {
        const newCalcNum = calcForms.map(form => {
            if (form.name === e.target.name) {
                return {
                    ...form,
                    value: e.target.value
                }
            }
            return form
        })
        setCalcForms(newCalcNum);
    }

    const handleOnClick = (e) =>{
        let result=0;
        for(let i = 0 ; i < calcForms.length; i++){
            if(calcForms[i].checked){
                result += Number(calcForms[i].value);
            }
            
        }
        setNum(result);
    }


    return <>
        {
            calcForms.map(form => (<>
                <input type="checkbox" name={form.name} checked={form.checked} onChange={handleOnChange} />
                <input type="text" name={form.name} value={form.value} onChange={handleInputNum} />
            </>
            )
            )
        }
        <button onClick={handleOnClick}>계산</button>
        <h1>합계: {num}</h1>

    </>

}

export default MultiInputSample4;
import { use, useState } from "react";

function MultiInputSample2() {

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
        },
    ]);

    const [sum,setSum] = useState(0);

    const handleOnChange = (e) => {
        const newCalcForm = calcForms.map(form => {
            if (form.name === e.target.name) {
                return {
                    ...form,
                    checked: e.target.checked
                }
            }
            return form
        });
        setCalcForms(newCalcForm);
    }

    const handleInputNum = (e) => {
        const newCalcForm = calcForms.map(form => {
            if (form.name === e.target.name) {
                return {
                    ...form,
                    value: e.target.value
                }
            }
            return form
        });
        setCalcForms(newCalcForm);
    }

    const handleSumOnClick = (e) => {
        let result=0;
        for(let i=0;i<calcForms.length;i++){
            if(calcForms[i].checked){
                result += Number(calcForms[i].value)
            }
        }

        setSum(result);
    }


    return <>
        {
            calcForms.map(form => (
                <>
                    <input type="checkbox" name={form.name} checked={form.checked} onChange={handleOnChange} />
                    <input type="text" name={form.name} value={form.value} onChange={handleInputNum} />
                </>
            ))
        }

        <button onClick={handleSumOnClick}>계산</button>
        <h1>합: {sum} </h1>
    </>
}

export default MultiInputSample2;
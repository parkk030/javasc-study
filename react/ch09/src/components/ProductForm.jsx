import { useState } from "react";
import "./productform.css";


function ProductForm({ form, setForm, mode }) {

    const handleFormOnChange = (e) => {
        setForm(prev =>
        ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const CATEGORY = [
        {
            id: 1,
            value: "전자기기"
        },
        {
            id: 2,
            value: "사무용품"
        },
        {
            id: 3,
            value: "식품"
        },
        {
            id: 4,
            value: "생활용품"
        },
    ]

    
    return  <fieldset className="product-form" disabled={mode !== "C"}>

        <label >
            <span class="required">상품코드</span>
            <input type="text" placeholder="P-000" name="code" value={form.code} onChange={handleFormOnChange} />
        </label>
        <label >
            <span class="required">상품명</span>
            <input type="text" name="name" value={form.name} onChange={handleFormOnChange}/>
        </label>
        <label >
            <span class="required">분류</span>
            <select name="category" value={form.category} onChange={handleFormOnChange} >
                <option value="0" disabled>선택</option>
                {
                    CATEGORY.map(category => (<option key={category.id} value={category.id}>{category.value}</option>))
                }
            </select>
        </label>
        <label >
            <span>단가</span>
            <input type="number" min={0} name="price" value={form.price} onChange={handleFormOnChange}/>
        </label>
        <label >
            <span>재고</span>
            <input type="number" min={0} name="stock" value={form.stock} onChange={handleFormOnChange}/>
        </label>
        <label >
            <span>등록일</span>
            <input type="date" name="regDate" value={form.regDate} onChange={handleFormOnChange}/>
        </label>

    </fieldset >
}

export default ProductForm
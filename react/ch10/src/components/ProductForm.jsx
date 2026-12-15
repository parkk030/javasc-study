function productForm({ setForm, form, disabled }) {

    const CATEGORIES = [
        { id: 1, name: "전자기기" },
        { id: 2, name: "사무용품" },
        { id: 3, name: "식품" },
        { id: 4, name: "생활용품" },
    ];

    const handleFormOnChange = (e) => {
        const { name, value } = e.target;

        if(["code"].includes(name)&& value.length > 1 && value.startsWith("P-")){
            setForm((prev) => ({ ...prev, [name]: value }));
            return;
        }
        if (["category"].includes(name)) {
            setForm((prev) => ({ ...prev, [name]: CATEGORIES.find(c=>c.id===parseInt(value)).name }));
            return;
        }
        if (["name", "regDate"].includes(name)) {
            setForm((prev) => ({ ...prev, [name]: value }));
            return;
        }
        if (["price", "stock"].includes(name)) {
              setForm((prev) => ({ ...prev, [name]: parseInt(value) }));
            return;
        }

    };

    return <section>
        <div>
            <div>
                <label htmlFor="">상품코드</label>
                <input type="text" placeholder="P-000" name="code" value={form.code} disabled={disabled} onChange={handleFormOnChange} />
            </div>
            <div>
                <label htmlFor="">상품명</label>
                <input type="text" name="name"  value={form.name} disabled={disabled} onChange={handleFormOnChange} />
            </div> <div>
                <label htmlFor="">분류</label>
                <select name="category" disabled={disabled}  value={form.category} onChange={handleFormOnChange}>
                    {
                        CATEGORIES.map(c =>
                            <option key={c.id} value={c.id}>{c.name}</option>)
                    }

                </select>

            </div>
        </div>
        <div>
            <div>
                <label htmlFor="">단가(원)</label>
                <input type="number" name="price"  value={form.price}  min={0} step={100} disabled={disabled} onChange={handleFormOnChange} />
            </div> <div>
                <label htmlFor="">재고 수량</label>
                <input type="number" name="stock"  value={form.stock} min={0} disabled={disabled} onChange={handleFormOnChange} />
            </div> <div>
                <label htmlFor="">등록일</label>
                <input type="date" name="regDate"  value={form.regDate} disabled={disabled} onChange={handleFormOnChange} />
            </div>
        </div>
    </section>



}


export default productForm;
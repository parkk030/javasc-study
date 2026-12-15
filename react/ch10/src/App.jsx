import { useState } from "react";
import "./app.css";
import ProductTable from "./components/ProductTable";
import ProductForm from "./components/ProductForm";

function App() {


    const [productObj, setProductObj] = useState({
        lastId: 0,
        products: [
            {
                id: 1, code: "P-001", name: "무선 마우스1", category: "전자기기", price:
                    25000, stock: 120, regDate: "2026-11-02"
            },
            {
                id: 2, code: "P-002", name: "무선 마우스2", category: "사무용품", price:
                    25000, stock: 120, regDate: "2026-11-02"
            },
            {
                id: 3, code: "P-003", name: "무선 마우스3", category: "식품", price:
                    25000, stock: 120, regDate: "2026-11-02"
            },
            {
                id: 4, code: "P-004", name: "무선 마우스4", category: "생활용품", price:
                    25000, stock: 120, regDate: "2026-11-02"
            },
        ],
    });

    const EMPTY_FORM = {
        code: "",
        name: "",
        category: "",
        price: "",
        stock: "",
        regDate: ""
    };

    const [searchInput, setSearchInput] = useState("");
    const [keyword, setKeyword] = useState("");
    const [mode, setMode] = useState("view");
    const [checkedIds, setCheckedIds] = useState([]);
    const [form, setForm] = useState(EMPTY_FORM);

    const isFormEnabled = mode === "register" || (mode === "modify" && checkedIds.length === 1);

    const handleSearchInputOnKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearchOnClick();
        }
    }

    const handleSearchOnClick = () => {
        setKeyword(searchInput);
    }

    const filteredProducts = productObj.products.filter(p => p.code.includes(keyword) || p.name.includes(keyword) || p.category.includes(keyword));

    const resetAll = () => {
        setMode("view");
        setCheckedIds([]);
        setForm(EMPTY_FORM);
    }

    const handleRegisterOnClick = () => {
        resetAll();
        setMode("register");
        setForm(prev => ({
            ...prev,
            code: "P-",
        }));
    }

    const handleModifyOnClick = () => {
        resetAll();
        setMode("modify");
    }

    const handleDeleteOnClick = () => {
        resetAll();
        setMode("delete");
    }

    const handleConfirmOnClick = () => {
        if (mode === "register") {
            registerProduct();
        } else if (mode === "delete") {
            deleteProducts();
        } else if (mode === "modify") {
            modifyProduct();
        }

        resetAll();
    }

    const handleCancelOnClick = () => {
        resetAll();
    }

    const registerProduct = () => {
        setProductObj(prev => ({
            lastId: prev.lastId + 1,
            products: [
                ...prev.products,
                {
                    id: prev.lastId + 1,
                    ...form,
                }
            ]
        }));
    }

    const deleteProducts = () => {
        setProductObj(prev => ({
            ...prev,
            products: prev.products.filter(p => !checkedIds.includes(p.id)),
        }));
    }

    const modifyProduct = () => {
        setProductObj(prev => ({
            ...prev,
            products: prev.products.map(p => {
                if (p.id === checkedIds[0]) {
                    return {
                        ...p,
                        ...form,
                    }
                }
                return p;
            })
        }))
    }


    const handleCheckOnChange = (productId) => {
        if (mode === "delete") {
            if (checkedIds.includes(productId)) {
                setCheckedIds(prev => prev.filter(pId => pId !== productId));
            } else {
                setCheckedIds(prev => [...prev, productId]);
            }
            return;
        }

        if (mode === "modify") {
            // setCheckedIds(checkedIds.includes(productId) ? [] : [productId]);
            if (checkedIds.includes(productId)) {
                setCheckedIds([]);
                setForm(EMPTY_FORM);
            } else {
                setCheckedIds([productId]);
                const { id, ...rest } = filteredProducts.find(p => p.id === productId);
                setForm(rest);
            }

        }
    }

    const handleCheckAllOnChange = (e) => {
        if (e.target.checked) {
            setCheckedIds(filteredProducts.map(p => p.id));
        } else {
            setCheckedIds([]);
        }
    }


    return <div className="layout">
        <div className="container">
            <header>
                <nav>
                    <div className="header-button-group">
                        <div>
                            <button onClick={handleRegisterOnClick}>등록</button>
                            <button onClick={handleModifyOnClick}>수정</button>
                            <button onClick={handleDeleteOnClick}>삭제</button>
                        </div>
                        <div>
                            <button onClick={handleConfirmOnClick}>확인</button>
                            <button onClick={handleCancelOnClick}>취소</button>
                        </div>
                    </div>
                    <div>
                        <input type="text" value={searchInput} onKeyDown={handleSearchInputOnKeyDown} onChange={(e) => setSearchInput(e.target.value)} />
                        <button onClick={handleSearchOnClick}>조회</button>
                    </div>
                </nav>
                <ProductForm form={form} setForm={setForm} disabled={!isFormEnabled} />
            </header>
            <ProductTable mode={mode} products={filteredProducts} checkedIds={checkedIds} totalCount={productObj.products.length} onCheck={handleCheckOnChange} onCheckAll={handleCheckAllOnChange} />
        </div>
    </div >
}

export default App;
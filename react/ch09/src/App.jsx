import { useState } from "react";
import Layout from "./components/Layout.jsx"
import ProductForm from "./components/ProductForm.jsx";
import ProductTable from "./components/ProductTable.jsx";
import Toolbar from "./components/Toolbar.jsx";

const EMPTY_FORM = { code: "", name: "", category: "", price: "", stock: "", regDate: "" }



function App() {

    const formToProduct = () => ({
        ...form,
        code: form.code.trim(),
        name: form.name.trim(),
        price: Number(form.price),
        stock: Number(form.stock),
    });



    const registerProduct = () => {
        const newProduct = formToProduct();
        setProductsData((prev) => ({
            lastId: prev.lastId + 1,
            products: [
                ...prev.products,
                {
                    id: prev.lastId + 1,
                    ...newProduct,
                },
            ],
        }));

    }





    const [checkedIds, setCheckedIds] = useState([]);
    const [form, setForm] = useState(EMPTY_FORM);
    const [searchInput, setSearchInput] = useState("");
    const [keyword, setKeyword] = useState("");
    const [productsData, setProductsData] = useState({
        lastId: 2,
        products: [{
            id: 1, code: "P-001", name: "무선 마우스", category: "전자기기", price:
                25000, stock: 120, regDate: "2026-11-02"
        },
        {
            id: 2, code: "P-002", name: "무선 키보드", category: "전자기기", price:
                25000, stock: 120, regDate: "2026-11-03"
        },],
    })

    const filteredProducts =
        productsData.products.filter(
            (p) =>
                p.code.includes(keyword) ||
                p.name.includes(keyword) ||
                p.category.includes(keyword)
        );


    const handleSearchOnClick = () => {

        setKeyword(searchInput.trim());

    };

    const [mode, setMode] = useState("R");

    const resetAll = () => {
        setMode("R");
        setForm(EMPTY_FORM);
        setCheckedIds([]);

    }

    const handleCheckOnChange = (productId) => {
        if (mode === 'M') {
            
        }
        else if (mode === 'D') {
            setCheckedIds((prev) =>
                prev.includes(productId)
                    ? prev.filter(id => id !== productId) // 있으면 빼기
                    : [...prev, productId] // 없으면 추가
            );
        };
    }

    return <Layout>
        <Toolbar productsData={productsData} setProductsData={setProductsData}
            searchInput={searchInput} setSearchInput={setSearchInput}
            handleSearchOnClick={handleSearchOnClick}
            mode={mode} setMode={setMode}
            resetAll={resetAll}
            registerProduct={registerProduct} />
        <ProductForm productsData={productsData} setProductsData={setProductsData} mode={mode} setMode={setMode}
            form={form} setForm={setForm} />
        <ProductTable productsData={productsData} setProductsData={setProductsData} filteredProducts={filteredProducts} 
        handleCheckOnChange={handleCheckOnChange}/>
    </Layout>

}



export default App;
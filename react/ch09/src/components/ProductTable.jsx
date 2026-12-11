import "./producttable.css"


function ProductTable({ productsData, setProductsData, filteredProducts ,handleCheckOnChange}) {


    return <>

        <div className="product-table">
            <div className="table-info">
                <span className="search">조회 건 / 전체 건</span>
                <span className="search">재고금액합계 원</span>
            </div>
            <div className="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th class="check">
                                <input type="checkbox" disabled>
                                </input>
                            </th>
                            <th>번호</th>
                            <th>상품코드</th>
                            <th>상품명</th>
                            <th>분류</th>
                            <th>단가</th>
                            <th>재고</th>
                            <th>재고금액</th>
                            <th>등록일</th>

                        </tr>
                    </thead>

                    <tbody>
                        {
                            filteredProducts.length === 0 ? (<tr>
                                <td colSpan={9} className="empty">
                                    조회된 상품이 없습니다.
                                </td>
                            </tr>) : (

                                filteredProducts.map(pro => (

                                    <tr key={pro.id}>
                                        <td>
                                            <input type="checkbox" disabled onChange={() => handleCheckOnChange(pro.id)}>
                                            </input>
                                        </td>
                                        <td>{pro.id}</td>
                                        <td>{pro.code}</td>
                                        <td>{pro.name}</td>
                                        <td>{pro.category}</td>
                                        <td>{pro.price}</td>
                                        <td>{pro.stock}</td>
                                        <td>{pro.price * pro.stock}</td>
                                        <td>{pro.regDate}</td>
                                    </tr>
                                ))
                            )}
                    </tbody>
                </table>
            </div>

        </div>
    </>
}

export default ProductTable;
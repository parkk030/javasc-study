




function ProductTable({products,totalCount}){

    const totalAmount = products.reduce((acc, cur) => acc + (cur.price * cur.stock), 0)
    return <main>
                <div>
                    <div>조회 : {products.length }건 / 전체 {totalCount}건</div>
                    <div>재고 금액 합계: {totalAmount}원</div>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>
                                <input type="checkbox" />
                            </th>
                            <th>상품코드</th>
                            <th>상품명</th>
                            <th>분류</th>
                            <th>단가(원)</th>
                            <th>재고 수량</th>
                            <th>등록일</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                           products.map(p => (
                                    <tr key={p.id}>
                                        <td>
                                            <input type="checkbox" />
                                        </td>
                                        <td>{p.code}</td>
                                        <td>{p.name}</td>
                                        <td>{p.category}</td>
                                        <td>{p.price}</td>
                                        <td>{p.stock}</td>
                                        <td>{p.regDate}</td>
                                    </tr>
                                ))}
                    </tbody>
                </table>
            </main>
}

export default ProductTable;
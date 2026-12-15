function MemberTable({ memberObj, members, mode, checkedIds, onCheck }) {

     const isCheckable = mode === "modify" || mode === "delete"; 
    const smsCount = memberObj.members.filter(s => s.sms).length;
    
    const GRADE_CLASS = {
        "일반": "normal",
        "실버": "silver",
        "골드": "gold",
        "VIP": "vip"
    }



    return <section className='member-table'>
        <div className='table-info'>
            <span>조회 {members.length}명 / 전체 {members.length}명</span>
            <span>문자 수신 동의 {smsCount}명</span>
        </div>
        <div className='table-wrap'>
            <table>
                <thead>
                    <tr>
                        <th className="check">
                            <input type="checkbox" disabled>
                            </input>
                        </th>
                        <th>아이디</th>
                        <th>이름</th>
                        <th>성별</th>
                        <th>등급</th>
                        <th>연락처</th>
                        <th>가입일</th>
                        <th>문자수신</th>

                    </tr>
                </thead>
                <tbody>
                    {
                        members.map(m => (
                            <tr key={m.id}>
                                <td className="check">
                                    <input
                                        type="checkbox"
                                        disabled={!isCheckable}
                                        checked={checkedIds.includes(m.id)}
                                        onChange={() => onCheck(m.id)}
                                    />
                                </td>
                                <td>{m.memberId}</td>
                                <td>{m.name}</td>
                                <td>{m.gender}</td>
                                <td>{m.grade}</td>
                                <td>{m.phone}</td>
                                <td>{m.joinDate}</td>
                                <td>{m.sms ? "동의" : "거부"}</td>
                            </tr>
                        ))}

                </tbody>
            </table>
        </div>
    </section>
}
export default MemberTable;
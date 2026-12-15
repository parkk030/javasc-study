function MemberDetail({ mode, onChangeMode, disabled, onCancel, onCheck, form, setForm }) {

    const handleFormOnChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value, // checkbox는
            
        }));
    }




    return <aside className='member-detail'>
        <div className='detail-header'>
            <h2>회원 상세</h2>
            <p>아래 버튼으로 작업하세요.</p>
        </div>
        <fieldset className='detail-form' >
            <label htmlFor="">
                <span>아이디</span>
                <input type="text" disabled={disabled} name="memberId" value={form.memberId} onChange={handleFormOnChange} />
            </label>
            <label htmlFor="">
                <span>이름</span>
                <input type="text" disabled={disabled} name="name" value={form.name} onChange={handleFormOnChange}/>
            </label>
            <div className='row'>
                <span>성별</span>
                <label htmlFor="">
                    <input type="radio" name="gender" value="M"
                        checked={form.gender === "M"} disabled={disabled} onChange={handleFormOnChange}/>
                    남
                </label>
                <label htmlFor="">
                    <input type="radio" name="gender" value="F"
                        checked={form.gender === "F"} disabled={disabled} onChange={handleFormOnChange}/>
                    여
                </label>
            </div>
            <label htmlFor="">
                <span>등급</span>
                <select name="grade" id="" disabled={disabled} value={form.grade} onChange={handleFormOnChange}>
                    <option value="">선택</option>
                <option value="일반">일반</option>
                <option value="실버">실버</option>
                <option value="골드">골드</option>
                <option value="VIP"> VIP</option>
                </select>
            </label>
            <label htmlFor="">
                <span>연락처</span>
                <input type="text" placeholder='000-0000-0000' name="phone" disabled={disabled} value={form.phone}onChange={handleFormOnChange}/>
            </label>
            <label htmlFor="">
                <span>가입일</span>
                <input type="date" disabled={disabled} name="joinDate" value={form.joinDate} onChange={handleFormOnChange}/>
            </label>
            <div className='row'>
                <span>문자수신</span>
                <label htmlFor="">
                    <input type="checkbox" name="sms" checked={form.sms} disabled={disabled} onChange={handleFormOnChange}/>
                    마케팅 문자 수신 동의
                </label>
            </div>
        </fieldset>
        <div className='detail-buttons'>
            <div>
                <button className='btn-register' onClick={() => onChangeMode("register")}>등록</button>
                <button className='btn-modify' onClick={() => onChangeMode("modify")}>수정</button>
                <button className='btn-delete' onClick={() => onChangeMode("delete")}>삭제</button>
            </div>
            <div>
                <button className='btn-confirm' onClick={onCheck}>확인</button>
                <button className='btn-cancel' onClick={onCancel}>취소</button>
            </div>
        </div>
    </aside>
}
export default MemberDetail;
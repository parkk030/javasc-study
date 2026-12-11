import { useState } from "react";
import "./toolbar.css";


const MODE_LABEL = {
    R: "",
    C: "등록 중 - 내용을 입력하고 확인을 누르세요.",
    M: "수정 중 - 수정할 상품을 1건 선택하세요.",
    D: "삭제 중 - 삭제할 상품을 체크하세요."
};


function Toolbar({ searchInput, setSearchInput, handleSearchOnClick, mode, setMode, resetAll, registerProduct }) {

    const handleSearchInputOnKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearchOnClick();

        }
    }

    const handleSearchInputOnChange = (e) => {
        setSearchInput(e.target.value)

    }

    const handleRegisterOnClick = () => {
        resetAll();
        setMode("C");

    }

    const handleModifyOnClick = () => {
        resetAll();
        setMode("M");

    }

    const handleDeleteOnClick = () => {
        resetAll();
        setMode("D");

    }

    const handleConfirmOnClick = () => {
        if (mode === "C") {
            registerProduct();
        }
        else if (mode === "M") { /* 수정 처리 */ }
        else if (mode === "D") { /* 삭제 처리 */ }

        resetAll();   // 끝나면 읽기 모드로
    }

    const handleCancelOnClick = () => {

        resetAll();
    }



    return <div className="toolbar">
        <div className="crud-button">
            <button className="btn-register" onClick={handleRegisterOnClick} disabled={mode !== "R"}>등록</button>
            <button className="btn-modify" onClick={handleModifyOnClick} disabled={mode !== "R"}>수정</button>
            <button className="btn-delete" onClick={handleDeleteOnClick} disabled={mode !== "R"}>삭제</button>
            <span className="divider"></span>
            <button className="btn-confirm" onClick={handleConfirmOnClick} disabled={mode === "R"}>확인</button>
            <button className="btn-cancel" onClick={handleCancelOnClick} disabled={mode === "R"}>취소</button>
            <span className="mode-label">{MODE_LABEL[mode]}</span>
        </div>
        <div className="search-box">
            <input type="text" placeholder="상품코드 / 상품명 / 분류 검색" value={searchInput} onChange={handleSearchInputOnChange} onKeyDown={handleSearchInputOnKeyDown} />

            <button disabled={mode !== "R"}>조회</button>
        </div>
    </div>

}

export default Toolbar;
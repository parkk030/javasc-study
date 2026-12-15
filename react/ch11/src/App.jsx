import { useState } from 'react';
import './app.css'
import Layout from './components/Layout';
import MemberDetail from './components/MemberDetail';
import MemberTable from './components/MemberTable';
import SearchBar from './components/Searchbar';



function App() {


    const EMPTY_FORM = {
        memberId: "", name: "", gender: "M", grade: "", phone:
            "", joinDate: "", sms: false
    };

    const EMPTY_SEARCH = { name: "", grade: "" };

    const [memberObj, setMemberObj] = useState({
        lastId: 3,
        members: [
            {
                id: 1, memberId: "hong01", name: "홍길동1", gender: "M", grade:
                    "골드", phone: "010-1234-5678", joinDate: "2023-02-14", sms: true
            },
            {
                id: 2, memberId: "hong02", name: "홍길동2", gender: "M", grade:
                    "VIP", phone: "010-1234-5678", joinDate: "2022-02-14", sms: true
            },
            {
                id: 3, memberId: "hong03", name: "홍길동3", gender: "M", grade:
                    "VIP", phone: "010-1234-5678", joinDate: "2023-12-14", sms: false
            },
        ],
    });

    const [mode, setMode] = useState("view");
    const [form, setForm] = useState(EMPTY_FORM);
    const [searchForm, setSearchForm] = useState(EMPTY_SEARCH);
    const [searchCond, setSearchCond] = useState(EMPTY_SEARCH);
    const [checkedIds, setCheckedIds] = useState([]);

    const handleSearchOnClick = () => {

        setSearchCond({
            name:
                searchForm.name.trim(),
            grade:
                searchForm.grade
        })

    }
    const handleSearchResetOnClick = () => {
        setSearchCond(EMPTY_SEARCH);
        setSearchForm(EMPTY_SEARCH);
    }

    const filteredMembers = memberObj.members.filter(member =>
        member.name.includes(searchCond.name) &&
        (searchCond.grade === "" || member.grade === searchCond.grade)
    );

    const resetAll = () => {
        setMode("view");
        setForm(EMPTY_FORM);
        setCheckedIds([]);
    }

    const changeMode = (nextMode) => {
        resetAll();
        setMode(nextMode);
    }

    const isFormEnable = mode === "register" || (mode === "modify" && checkedIds.length === 1);

    const isFormValid = () => {
        if (form.memberId === "" || form.name === "" || form.grade === "") {
            alert("비었음!");
            
            return false;
        }
         return true;
    }

    const formToMember = () => ({
        ...form,
        memberId: form.memberId.trim(),
        name: form.name.trim(),
    })

    const handleConfirmOnClick = () => {
        if (mode === "register") {
            registerMember();
            
            resetAll();
        }
        if (mode === "modify") {
            modifyMember();
            resetAll();
        }
        if (mode === "delete") {
            deleteMembers();
            resetAll();
        }
    }

    const registerMember = () => {
        if (!isFormValid()) {
            console.log(memberObj);
            return;
        }
        if (memberObj.members.some(member => member.memberId === form.memberId)) {
            alert("이미존재합니다");
            return;
        }

        setMemberObj(prev => ({
            lastId: prev.lastId + 1,
            members: [...prev.members, {
                 id: prev.lastId + 1,
                ...formToMember(),     
            }]
        }))
       
    }

    const handleCheckOnChange = (rowId) =>{
        if(mode==="modify"){
            if(checkedIds.includes(rowId)){
                setCheckedIds([]);
                setForm(EMPTY_FORM);
                return;
            }
            setCheckedIds([rowId]);

            const foundMember = memberObj.members.find(member=>member.id===rowId);
            if(!foundMember){return;}
            const {id, ...rest} = foundMember;
            setForm(rest);
            return;
        }
        if(mode==="delete"){

        }

    }

    const modifyMember = () => {

    if (checkedIds.length !== 1) {
        return;
    }
    if (!isFormValid()) {
        return;
    }

    const targetId = checkedIds[0];
    const newMember = formToMember();

    if (memberObj.members.some(member =>
        member.id !== targetId && member.memberId === newMember.memberId
    )) {
        alert("이미 존재하는 아이디입니다");
        return;
    }

    setMemberObj(prev => ({
        ...prev,
        members: prev.members.map(member =>
            member.id === targetId
                ? { ...member, ...newMember }
                : member
        ),
    }));

    resetAll();
    }

    const deleteMembers = () => {

    }




    return <Layout searchBar={<SearchBar searchForm={searchForm} setSearchForm={setSearchForm} onSearch={handleSearchOnClick}></SearchBar>}>
        <MemberTable memberObj={memberObj} members={filteredMembers} mode={mode} checkedIds={checkedIds} onCheck={handleCheckOnChange}></MemberTable>
        <MemberDetail mode={mode} form={form} setForm={setForm} onChangeMode={changeMode} disabled={!isFormEnable} onCheck={handleConfirmOnClick} onCancel={resetAll}></MemberDetail>
    </Layout>
}
export default App;

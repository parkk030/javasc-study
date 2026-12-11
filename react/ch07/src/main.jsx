import { useState } from 'react';
import { createRoot } from 'react-dom/client'
import { AGE_GROUP, MAIN_LANGUAGE, INTERESTS } from './contants';
createRoot(document.getElementById('root')).render(<Form3 />);

// useState를 따로 정의
function Form1() {
    const [name, setName] = useState("");
    const [ageRange, setAgeRange] = useState("");
    const [mainLanguage, setMainLanguage] = useState("Java");
    const [interests, setInterests] = useState(["AI"]);

    console.log(name);
    console.log(ageRange);
    console.log(mainLanguage);
    console.log(interests);

    const handleNameInputOnChange = (e) => setName(e.target.value);
    const handleInterestCheckboxOnChange = (e) => {
        if (e.target.checked) {
            setInterests([...interests, e.target.value]);
        } else {
            setInterests(interests.filter(interest => interest !== e.target.value));
        }
    }

    return <form>
        <div>
            <h2>개발자 커뮤니티 가입 설문</h2>
        </div>
        <div>
            <label>
                <span>이름: </span>
                <input type="text" placeholder='홍길동' value={name} onChange={handleNameInputOnChange} />
            </label>
        </div>
        <div>
            <label>
                <span>나이대: </span>
                <select value={ageRange} onChange={(e) => setAgeRange(e.target.value)}>
                    <option value="10대">10대</option>
                    <option value="20대">20대</option>
                    <option value="30대">30대</option>
                    <option value="40대">40대</option>
                    <option value="50대">50대</option>
                    <option value="60대">60대</option>
                </select>
            </label>
        </div>
        <div>
            <div>주 사용 언어</div>
            <label>
                <input type="radio" name='mainLanguage' checked={mainLanguage === "Java"} value={"Java"} onChange={(e) => setMainLanguage(e.target.value)} />
                <span>Java</span>
            </label>
            <label>
                <input type="radio" name='mainLanguage' checked={mainLanguage === "JavaScript"} value={"JavaScript"} onChange={(e) => setMainLanguage(e.target.value)} />
                <span>JavaScript</span>
            </label>
            <label>
                <input type="radio" name='mainLanguage' checked={mainLanguage === "Python"} value={"Python"} onChange={(e) => setMainLanguage(e.target.value)} />
                <span>Python</span>
            </label>
        </div>
        <div>
            <div>관심 분야 (복수 선택)</div>
            <label>
                <input type="checkbox" checked={interests.includes("프론트엔드")} value={"프론트엔드"} onChange={handleInterestCheckboxOnChange} />
                <span>프론트엔드</span>
            </label>
            <label>
                <input type="checkbox" checked={interests.includes("백엔드")} value={"백엔드"} onChange={handleInterestCheckboxOnChange} />
                <span>백엔드</span>
            </label>
            <label>
                <input type="checkbox" checked={interests.includes("데이터베이스")} value={"데이터베이스"} onChange={handleInterestCheckboxOnChange} />
                <span>데이터베이스</span>
            </label>
            <label>
                <input type="checkbox" checked={interests.includes("AI")} value={"AI"} onChange={handleInterestCheckboxOnChange} />
                <span>AI</span>
            </label>
        </div>
    </form>
}

function Form2() {
    const AGE_GROUP = [
        {
            id: 1,
            value: "10대",
        },
        {
            id: 2,
            value: "20대",
        },
        {
            id: 3,
            value: "30대",
        },
        {
            id: 4,
            value: "40대",
        },
        {
            id: 5,
            value: "50대",
        },
        {
            id: 6,
            value: "60대",
        },
    ];

    const MAIN_LANGUAGE = [
        {
            id: 1,
            value: "Java",
        },
        {
            id: 2,
            value: "JavaScript",
        },
        {
            id: 3,
            value: "Python",
        },
    ];

    const INTERESTS = [
        {
            id: 1,
            value: "프론트엔드",
        },
        {
            id: 2,
            value: "백엔드",
        },
        {
            id: 3,
            value: "데이터베이스",
        },
        {
            id: 4,
            value: "AI",
        },
    ];
    const [name, setName] = useState("");
    const [ageRange, setAgeRange] = useState(0);
    const [mainLanguage, setMainLanguage] = useState(1);
    const [interests, setInterests] = useState([]);

    console.log(name);
    console.log(AGE_GROUP.filter(ageGroup => ageGroup.id === ageRange)[0] ?? { id: 0, value: "선택하세요" });
    console.log(MAIN_LANGUAGE.find(ml => ml.id === mainLanguage) ?? "선택된 주 언어가 없습니다.");
    console.log(interests.map(itr => INTERESTS.find(ITR => ITR.id === itr)));

    const handleNameInputOnChange = (e) => setName(e.target.value);
    const handleMainLanguageOnChange = (e, id) => {
        setMainLanguage(id);
    }
    const handleInterestOnChange = (e, id) => {
        setInterests(e.target.checked ? [...interests, id] : interests.filter(itr => itr !== id));
    }

    return <form>
        <div>
            <h2>개발자 커뮤니티 가입 설문</h2>
        </div>
        <div>
            <label>
                <span>이름: </span>
                <input type="text" placeholder='홍길동' value={name} onChange={handleNameInputOnChange} />
            </label>
        </div>
        <div>
            <label>
                <span>나이대: </span>
                <select value={ageRange} onChange={(e) => setAgeRange(parseInt(e.target.value))}>
                    <option value="0" disabled >선택하세요</option>
                    {
                        AGE_GROUP.map(ageGroup => (<option key={ageGroup.id} value={ageGroup.id}>{ageGroup.value}</option>))
                    }
                </select>
            </label>
        </div>
        <div>
            <div>주 사용 언어</div>
            {
                MAIN_LANGUAGE.map(ml => (
                    <label key={ml.id}>
                        <input type="radio" name='mainLanguage' checked={mainLanguage === ml.id} value={ml.value} onChange={(e) => handleMainLanguageOnChange(e, ml.id)} />
                        <span>{ml.value}</span>
                    </label>
                ))
            }
        </div>
        <div>
            <div>관심 분야 (복수 선택)</div>
            {
                INTERESTS.map(itr => (
                    <label key={itr.id}>
                        <input type="checkbox" checked={interests.includes(itr.id)} value={itr.value} onChange={(e) => handleInterestOnChange(e, itr.id)} />
                        <span>{itr.value}</span>
                    </label>
                ))
            }
        </div>

    </form>
}

function Form3() {
    const emptyForm = {
        name: "",
        ageGroupId: 0,
        mainLanguageId: 1,
        interestIds: [],
        isAgreed: false,
    }

    const [form, setForm] = useState(emptyForm);

    const handleFormOnChange = (e) => {
        const { type, name, value, checked } = e.target;

        if (["ageGroupId", "mainLanguageId"].includes(name)) {
            setForm({
                ...form,
                [name]: parseInt(value),
            });
            return;
        }

        if (["interestIds"].includes(name)) {
            setForm({
                ...form,
                [name]: checked ? [...form[name], parseInt(value)] : form[name].filter(id => id !== parseInt(value)),
            });
            return;
        }

        if (["isAgreed"].includes(name)) {
            setForm({
                ...form,
                [name]: checked,
            });
            return;
        }

        setForm({
            ...form,
            [name]: value,
        });
    }

    const handleSubmitOnClick = () => {
        // const user = {
        //     name: form.name,
        //     ageGroupId: form.ageGroupId,
        //     mainLanguageId: form.mainLanguageId,
        //     interestIds: form.interestIds,
        // };
        const { isAgreed, ...user } = form;

        alert(`이름: ${user.name}
나이대: ${AGE_GROUP.find(ag => ag.id === user.ageGroupId).value}
주 언어: ${MAIN_LANGUAGE.find(ml => ml.id === user.mainLanguageId).value}
관심분야: [${user.interestIds.map(itrId => INTERESTS.find(itr => itr.id === itrId).value).join(", ")}]
가입동의: ${form.isAgreed ? "동의" : "동의하지 않음"}`);

        fetch("", {
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(user),
        });
    }

    return <form>
        <div>
            <h2>개발자 커뮤니티 가입 설문</h2>
        </div>
        <div>
            <label>
                <span>이름: </span>
                <input type="text" placeholder='홍길동' name='name' value={form.name} onChange={handleFormOnChange} />
            </label>
        </div>
        <div>
            <label>
                <span>나이대: </span>
                <select name='ageGroupId' value={form.ageGroupId} onChange={handleFormOnChange}>
                    <option value="0" disabled >선택하세요</option>
                    {
                        AGE_GROUP.map(ageGroup => (<option key={ageGroup.id} value={ageGroup.id}>{ageGroup.value}</option>))
                    }
                </select>
            </label>
        </div>
        <div>
            <div>주 사용 언어</div>
            {
                MAIN_LANGUAGE.map(ml => (
                    <label key={ml.id}>
                        <input type="radio" name='mainLanguageId' checked={form.mainLanguageId === ml.id} value={ml.id} onChange={handleFormOnChange} />
                        <span>{ml.value}</span>
                    </label>
                ))
            }
        </div>
        <div>
            <div>관심 분야 (복수 선택)</div>
            {
                INTERESTS.map(itr => (
                    <label key={itr.id}>
                        <input type="checkbox" name='interestIds' checked={form.interestIds.includes(itr.id)} value={itr.id} onChange={handleFormOnChange} />
                        <span>{itr.value}</span>
                    </label>
                ))
            }
        </div>
        <div>
            <label>
                <input type='checkbox' name='isAgreed' checked={form.isAgreed} onChange={handleFormOnChange} />
                <span>개인정보 수집에 동의합니다.</span>
            </label>
        </div>
        <div>
            <button disabled={!form.isAgreed} onClick={handleSubmitOnClick}>제출</button>
            <button onClick={() => setForm(emptyForm)}>초기화</button>
        </div>
    </form>
}
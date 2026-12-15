function SearchBar({ searchForm, setSearchForm, onSearch }) {

    const handleSearchFormOnChange = (e) => {
        const { name, value } = e.target;

        setSearchForm(prev => ({
            ...prev,
            [name]: value,
        }))
    }
    const handleNameOnKeyDown = (e) => {
        if (e.key === "Enter") {
            onSearch();
        }
    }

    return <fieldset className='search-bar'>
        <label>
            이름
            <input type='text' name="name" value={searchForm.name} onChange={handleSearchFormOnChange} onKeyDown={handleNameOnKeyDown}></input>
        </label>
        <label>
            등급
            <select name="grade" id="" onChange={handleSearchFormOnChange}>
                <option value="">선택</option>
                <option value="일반">일반</option>
                <option value="실버">실버</option>
                <option value="골드">골드</option>
                <option value="VIP"> VIP</option>
            </select>
        </label>
        <button className='btn-search' onClick={onSearch}>조회</button>
        <button className='btn-reset'>초기화</button>
    </fieldset>
}
export default SearchBar
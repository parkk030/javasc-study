function Main4({isShow, page}){

    const pages = [
                <div>
                1번 페이지
                </div>,
                <div>
                2번 페이지
                </div>,
                <div>
                3번 페이지
                </div>,
    ];



    if(isShow){
        return <h1>{pages[page-1]}</h1>
    }

    return <>
    </>
}



export default Main4;
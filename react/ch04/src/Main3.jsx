function Main3(){

    const isShow = false;

    console.log(true && 10); //10
    console.log(false && 10); //false
    console.log(true && 1 && 10); 
    console.log(true && 0 && 10); 

    return <>
        {isShow ? <h1>보임</h1> : <></>}
        {isShow && <h1>보임</h1>}
        {isShow || <h1>보임</h1>}
    </>
}

export default Main3;
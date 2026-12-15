function Layout({ searchBar,children }) {
    return <div className="layout">
        <div className="container">
            <header>
                <h1>회원 관리</h1>
                {searchBar}
            </header>
            <main>
                {children}
            </main>
        </div>
    </div>
}

export default Layout;
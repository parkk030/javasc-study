import "./layout.css";

function Layout({ children }) {

    return <div className="layout">
        <div className="container">
            <header>
                <h1>상품 관리</h1>
            </header>
            <main>
                {children}
            </main>
        </div>
    </div>
}

export default Layout;
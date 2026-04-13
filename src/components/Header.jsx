import logo from '../assets/logo.png';

function Header() {
    return (
        <>
            <header className="header" id="header">
                <div className="container">
                    <img src={logo} className="logo" alt="Logo" />
                    <div className="links">
                        <span className="icon">
                            <span></span>
                            <span></span>
                            <span></span>
                        </span>
                        <ul>
                            <li><a href="#">Services</a></li>
                            <li><a href="#">Portfolio</a></li>
                            <li><a href="#">About</a></li>
                            <li><a href="#">Contact</a></li>
                        </ul>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header;


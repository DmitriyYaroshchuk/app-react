import Link from "./Link.jsx";
import Logo from "./Logo.jsx";
import {links} from "../../engine/config/routers.jsx";


function Header() {
    return (
        <header className="header">
            <Logo/>
            <ul className="header__list">
                <li><Link type="nav" to={links.smiles}>Smiles</Link></li>
                <li><Link type="nav" to={links.time}>Time</Link></li>
                <li><Link type="nav" to={links.todo}>ToDos</Link></li>
                <li><Link type="nav" to={links.timer}>Timer</Link></li>
            </ul>
        </header>
    );
}

export default Header;

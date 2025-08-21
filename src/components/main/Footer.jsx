// Parts
import Link from "./Link.jsx";
import Logo from "./Logo.jsx";

// Helpers

function Footer() {
    return (
        <footer className="footer">
            <Logo/>
            <ul>
                <li>Номер телефона: <Link type="a" to="tel:+123123123">+123123123</Link></li>
                <li>Email: <Link type="a" to="mailto: someone@example.com">someone@example.com</Link></li>
            </ul>
        </footer>
    );
}

export default Footer;

import './Header.css'
import { Link, NavLink } from "react-router-dom"

function Header()
{
    return(
    <header className="site-header">
    <div className="info">

       <div className="top-contact">
        <div className="info-item info-item--location"><img className="location" src="https://cdn-icons-png.flaticon.com/512/3082/3082383.png" alt="" />
            <span>Gold Coast, QLD</span></div>
        <a className="info-item info-item--email" href="mailto:contact@glowback.au"><img className="email" src="https://cdn-icons-png.flaticon.com/512/542/542689.png" alt="" />
            <span>contact@glowback.au</span></a>
        <a className="info-item info-item--phone" href="tel:+61426750553"><img className="phone" src="https://cdn-icons-png.flaticon.com/512/126/126341.png" alt="" />
            <span>0426 750 553</span></a>
       </div>
        
        <div className="socials">
        <a className="socials-icons" href="https://instagram.com/glowbackcleaning" target="_blank" rel="noopener noreferrer" aria-label="Glow Back Cleaning on Instagram">
            <img className="instagram" src="https://i.pinimg.com/564x/e0/fc/a0/e0fca0dd47becbf0dbf7152dcb15c1b4.jpg" alt="" />
        </a>
        <a className="socials-icons" href="https://facebook.com/glowbackcleaning" target="_blank" rel="noopener noreferrer" aria-label="Glow Back Cleaning on Facebook">
            <img className="facebook" src="https://i.pinimg.com/originals/d5/e1/cf/d5e1cf0a96bad7c64e868128e6190c2f.png" alt="" />
        </a>
        </div>

 </div>


<div className ="logo-menu">
    <Link className="logo" to="/" aria-label="Glow Back Cleaning Solutions home">
        <span className="glow">glow</span>
        <span className="back">back</span>
    </Link>
    <nav className="menu" aria-label="Main navigation">
        <NavLink className={({ isActive }) => `menu-link${isActive ? ' menu-link--active' : ''}`} to="/aboutus">About Us</NavLink>
        <NavLink className={({ isActive }) => `menu-link${isActive ? ' menu-link--active' : ''}`} to="/services">Our Services</NavLink>
        <NavLink className={({ isActive }) => `menu-link${isActive ? ' menu-link--active' : ''}`} to="/contact">Contact Us</NavLink>
        <Link className="button-get-quote" to="/quote">Get Quote</Link>
    </nav>
</div>
    </header>
    )
}

export default Header

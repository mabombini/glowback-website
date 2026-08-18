import './Header.css'

function Header()
{
    return(
    <>
    <div className="info">

       <div className="initial-info">
        <div className="initial-info"><img className="location" src="https://cdn-icons-png.flaticon.com/512/3082/3082383.png"></img>
            <div>Gold Coast, QLD</div></div>
        <div className="initial-info"><img className="email" src="https://cdn-icons-png.flaticon.com/512/542/542689.png"></img>
            <div>contact@glowback.au</div></div>
        <div className="initial-info"><img className="phone" src="https://cdn-icons-png.flaticon.com/512/126/126341.png"></img>
            <div>0426 750 553</div></div>
       </div>
        
        <div className="socials">
        <div className="socials-icons"><img className="instagram" src="https://i.pinimg.com/564x/e0/fc/a0/e0fca0dd47becbf0dbf7152dcb15c1b4.jpg"></img></div>
        <div className="socials-icons"><img className="facebook" src="https://i.pinimg.com/originals/d5/e1/cf/d5e1cf0a96bad7c64e868128e6190c2f.png"></img></div>
        </div>

 </div>


<div className ="logo-menu">
    <div className="logo">
        <a className="glow">glow</a>
        <a className="back">back</a>
    </div>
    <div className="menu">
        <a className="menu-link">About Us</a>
        <a className="menu-link">Our Services</a>
        <a className="menu-link">Contact Us</a>
        <button className="button-get-quote" onclick="window.location.href='getquote.html';">Get Quote</button>
    </div>
</div>
    </>
    )
}

export default Header
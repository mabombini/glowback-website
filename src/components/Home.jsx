import { Link } from 'react-router-dom'
import heroPhoto from '../assets/img/firstphoto.jpg'
import './Home.css'

function Home() {
    return (
        <main className="home-hero">
            <div className="home-hero__image-wrap">
                <img src={heroPhoto} className="home-hero__image" alt="A beautifully cleaned and refreshed home interior" />
                <div className="home-hero__badge">
                    <span>Fresh spaces</span>
                    <strong>Flawless finishes</strong>
                </div>
            </div>

            <div className="home-hero__content">
                <p className="home-hero__eyebrow">Glow Back Cleaning Solutions</p>
                <h1>Ready to bring <em>that glow</em> back?</h1>
                <p className="home-hero__intro">Detailed, dependable cleaning that leaves every corner feeling fresh, cared for and ready to shine.</p>
                <div className="home-hero__actions">
                    <Link className="home-hero__primary" to="/quote">Get a bond clean quote</Link>
                    <Link className="home-hero__secondary" to="/aboutus">Why choose us <span aria-hidden="true">→</span></Link>
                </div>
                <div className="home-hero__highlights" aria-label="Our service highlights">
                    <span>Detail-focused</span><span>Reliable service</span><span>Bond clean specialists</span>
                </div>
            </div>
        </main>
    )
}

export default Home

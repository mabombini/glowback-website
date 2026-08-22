import { Link } from 'react-router-dom'
import './Services.css'

const services = [
    {
        number: '01',
        title: 'Bond Cleans',
        tagline: 'Leave with confidence',
        description: 'A detailed, top-to-bottom clean that helps present your rental at its best for the final inspection.',
        features: ['Kitchens and appliances', 'Bathrooms and wet areas', 'Floors, skirting and surfaces', 'Detail-focused finishing touches'],
    },
    {
        number: '02',
        title: 'Deep Cleans',
        tagline: 'A true home refresh',
        description: 'More than a regular tidy—our deep cleans target built-up grime and overlooked areas to restore freshness throughout your home.',
        features: ['High-touch surfaces', 'Kitchen and bathroom detail', 'Hard-to-reach areas', 'A thorough room-by-room clean'],
    },
    {
        number: '03',
        title: 'Post-Construction Cleans',
        tagline: 'From worksite to welcome',
        description: 'Careful cleaning after building or renovation work, helping turn a dusty project into a polished, ready-to-enjoy space.',
        features: ['Dust and fine debris removal', 'Fixtures and surfaces', 'Floors and interior glass', 'Final presentation clean'],
    },
]

function Services() {
    return (
        <main className="services">
            <header className="services__header">
                <p className="services__eyebrow">What we do</p>
                <h1>Professional cleaning, made for life’s big transitions.</h1>
                <p>Whether you are moving out, refreshing your home or finishing a renovation, Glow Back brings care and attention to every surface.</p>
            </header>

            <section className="services__grid" aria-label="Cleaning services">
                {services.map((service) => (
                    <article className="service-card" key={service.title}>
                        <div className="service-card__top">
                            <span className="service-card__number">{service.number}</span>
                            <span className="service-card__sparkle" aria-hidden="true">✦</span>
                        </div>
                        <p className="service-card__tagline">{service.tagline}</p>
                        <h2>{service.title}</h2>
                        <p className="service-card__description">{service.description}</p>
                        <ul>
                            {service.features.map((feature) => <li key={feature}>{feature}</li>)}
                        </ul>
                    </article>
                ))}
            </section>

            <section className="services__cta">
                <div><p className="services__eyebrow">Let’s get started</p><h2>Tell us what needs its glow back.</h2></div>
                <Link className="services__quote-link" to="/quote">Request a free quote <span aria-hidden="true">→</span></Link>
            </section>
        </main>
    )
}

export default Services

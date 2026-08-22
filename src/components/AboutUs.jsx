
import aboutPhoto from '../assets/img/IMG_7759.jpg'
import './AboutUs.css'

function AboutUs() {
    return (
        <main className="about">
            <section className="about__intro">
                <div className="about__copy">
                    <p className="about__eyebrow">About Glow Back</p>
                    <h1>A cleaner finish. A smoother handover.</h1>
                    <p className="about__lead">Glow Back Cleaning Solutions helps Gold Coast renters, property managers and homeowners enjoy spaces that feel genuinely renewed.</p>
                    <p>Bond cleans are where we shine. We understand that moving is already a big job, so we bring a careful eye, a dependable approach and the kind of detailed clean that helps a property look its very best for the final inspection.</p>
                    <p>From kitchens and bathrooms to skirting boards, floors and those easy-to-miss finishing touches, we take pride in doing the work thoroughly. The result is a fresh, welcoming home—and one less thing for you to worry about.</p>
                </div>
                <div className="about__visual">
                    <img src={aboutPhoto} alt="A bright, freshly cleaned home interior" />
                    <div className="about__quote">“We treat every clean like the final details matter—because they do.”</div>
                </div>
            </section>
            <section className="about__values" aria-label="Why choose Glow Back">
                <article><span>01</span><h2>Bond clean focus</h2><p>A methodical top-to-bottom clean designed with final inspections in mind.</p></article>
                <article><span>02</span><h2>Care in every corner</h2><p>We notice the small details that turn a tidy property into a beautifully finished one.</p></article>
                <article><span>03</span><h2>Friendly and reliable</h2><p>Clear communication, genuine care and a service you can feel comfortable booking.</p></article>
            </section>
        </main>
    )
}

export default AboutUs

import { useState } from 'react'
import './ContactUs.css'

const initialForm = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
}

function ContactUs() {
    const [form, setForm] = useState(initialForm)
    const [submitted, setSubmitted] = useState(false)

    const handleChange = ({ target }) => {
        setForm((current) => ({ ...current, [target.name]: target.value }))
        setSubmitted(false)
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        // Replace this with the backend email request when the endpoint is ready.
        setSubmitted(true)
    }

    return (
        <main className="contact-page">
            <section className="contact-intro">
                <p className="contact-eyebrow">Contact Glow Back</p>
                <h1>Let’s bring your space back to life.</h1>
                <p className="contact-lead">Have a question or need to speak with our team? Send us a message and we’ll be happy to help.</p>

                <div className="contact-details">
                    <a href="tel:+61426750553"><span aria-hidden="true">01</span><div><small>Call us</small><strong>0426 750 553</strong></div></a>
                    <a href="mailto:contact@glowback.au"><span aria-hidden="true">02</span><div><small>Email us</small><strong>contact@glowback.au</strong></div></a>
                    <div><span aria-hidden="true">03</span><div><small>Service area</small><strong>Gold Coast, QLD</strong></div></div>
                </div>

                <div className="contact-note"><span aria-hidden="true">✦</span><p><strong>We’re here to help.</strong><br />Use this page for general questions, feedback or support. Quote requests have their own detailed form.</p></div>
            </section>

            <section className="contact-form-wrap">
                <div className="contact-form-heading">
                    <p className="contact-eyebrow">Send an enquiry</p>
                    <h2>Send us a message</h2>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="contact-form__row">
                        <label>Full name <span>*</span><input name="name" type="text" autoComplete="name" value={form.name} onChange={handleChange} placeholder="Your name" required /></label>
                        <label>Email address <span>*</span><input name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required /></label>
                    </div>
                    <div className="contact-form__row">
                        <label>Phone number<input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={handleChange} placeholder="Your phone number" /></label>
                        <label>Subject <span>*</span><input name="subject" type="text" value={form.subject} onChange={handleChange} placeholder="What is your message about?" required /></label>
                    </div>
                    <label>Your message <span>*</span><textarea name="message" rows="6" value={form.message} onChange={handleChange} placeholder="How can we help?" required /></label>
                    <button type="submit">Send enquiry <span aria-hidden="true">→</span></button>
                    <p className="contact-form__privacy">By submitting this form, you agree to be contacted about your enquiry.</p>
                    {submitted && <p className="contact-form__success" role="status"><strong>Your form is ready.</strong> Front-end submission works; connect your email endpoint to send this enquiry.</p>}
                </form>
            </section>
        </main>
    )
}

export default ContactUs

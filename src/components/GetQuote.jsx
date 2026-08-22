import { useState } from 'react'
import venetianBlinds from '../assets/img/blinds/blind1.jpg'
import verticalBlinds from '../assets/img/blinds/blind2.jpg'
import rollerBlinds from '../assets/img/blinds/blind3.jpg'
import plantationShutters from '../assets/img/blinds/blind4.png'
import glassLouvres from '../assets/img/blinds/louvres.jpg'
import './GetQuote.css'

const initialForm = {
    name: '', email: '', address: '', preferredDate: '', pets: '', yearsAtProperty: 0,
    bedrooms: 0, bathrooms: 0, secondKitchen: '', toilets: 0, livingRooms: 0,
    furnished: '', wallClean: 1, windows: 0, venetian: 0, vertical: 0, roller: 0,
    shutters: 0, louvres: 0, separateLaundry: '', outdoorAreas: 0, garage: '',
    extras: [], otherExtra: '', steamCleaning: '',
}

const blindTypes = [
    { name: 'venetian', label: 'Venetian blinds', image: venetianBlinds },
    { name: 'vertical', label: 'Vertical blinds', image: verticalBlinds },
    { name: 'roller', label: 'Roller blinds', image: rollerBlinds },
    { name: 'shutters', label: 'Plantation shutters', image: plantationShutters },
]

const countFields = [
    ['bedrooms', 'How many bedrooms?'],
    ['bathrooms', 'How many bathrooms?'],
    ['toilets', 'How many separate toilets / powder rooms?'],
    ['livingRooms', 'How many TV, study, dining, living or family rooms?'],
    ['windows', 'How many windows / glass sliding doors?'],
    ['outdoorAreas', 'How many patios, carports, balconies or entertaining decks?'],
]

function NumberControl({ name, label, value, onChange, compact = false }) {
    const update = (nextValue) => onChange(name, Math.max(0, Number(nextValue) || 0))

    return (
        <label className={`quote-count${compact ? ' quote-count--compact' : ''}`}>
            <span>{label} <b>*</b></span>
            <span className="quote-stepper">
                <button type="button" onClick={() => update(value - 1)} aria-label={`Decrease ${label}`}>−</button>
                <input type="number" name={name} min="0" step="1" value={value} onChange={(event) => update(event.target.value)} required />
                <button type="button" onClick={() => update(value + 1)} aria-label={`Increase ${label}`}>+</button>
            </span>
        </label>
    )
}

function YesNo({ name, legend, value, onChange, optional = false }) {
    return (
        <fieldset className="quote-choice">
            <legend>{legend} {!optional && <b>*</b>}</legend>
            <div>
                {['Yes', 'No'].map((option) => (
                    <label key={option}><input type="radio" name={name} value={option.toLowerCase()} checked={value === option.toLowerCase()} onChange={onChange} required={!optional} /><span>{option}</span></label>
                ))}
            </div>
        </fieldset>
    )
}

function GetQuote() {
    const [form, setForm] = useState(initialForm)
    const [submitted, setSubmitted] = useState(false)
    const today = new Date().toISOString().split('T')[0]

    const updateField = (name, value) => {
        setForm((current) => ({ ...current, [name]: value }))
        setSubmitted(false)
    }

    const handleChange = ({ target }) => updateField(target.name, target.value)

    const toggleExtra = ({ target }) => {
        setForm((current) => ({
            ...current,
            extras: target.checked ? [...current.extras, target.value] : current.extras.filter((extra) => extra !== target.value),
            otherExtra: target.value === 'Other' && !target.checked ? '' : current.otherExtra,
        }))
        setSubmitted(false)
    }

    const handleSubmit = async(event) => {
        event.preventDefault()
        
        const submitData = {
            name: form.name,
            email: form.email,
            address: form.address,
            dateOfService: form.preferredDate,
            pets: form.pets,
            kitchenette: form.secondKitchen,
            timePeriod: form.yearsAtProperty,
            bedrooms: form.bedrooms,
            bathrooms: form.bathrooms,
            livingrooms:form.livingRooms,
            furnished: form.furnished,
            powder: form.toilets,
            laundry:form.separateLaundry,
            garage:form.garage,
            external:form.outdoorAreas,
            walls: form.wallClean,
            windows:form.windows,
            venitianBlinds:form.venetian,
            verticalBlinds:form.vertical,
            rollerBlinds:form.roller,
            platationShutters:form.shutters, 
            glassLouvres:form.louvres,
            extras:form.extras,
            other:form.otherExtra,
            steamCleaning:form.steamCleaning
        }

        try{
            console.log("testing", submitData)
            const response = await fetch("http://localhost:3000/calculateQuote",
            {
                method: "POST",
                headers: { "Content-Type": "application/json"},
                body: JSON.stringify(submitData)
            })    
        } catch (err)
        {
            console.error("Error loading customer data:", err);
        }
        
    
        setSubmitted(true)
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
    }

    return (
        <main className="quote-page">
            <header className="quote-header">
                <p className="quote-eyebrow">Request a bond clean quote</p>
                <h1>Tell us about your property.</h1>
                <p>The details below help us understand the size and scope of your clean. Fields marked <b>*</b> are required.</p>
            </header>

            <form className="quote-form" onSubmit={handleSubmit}>
                <section className="quote-section">
                    <div className="quote-section__heading"><span>01</span><div><h2>Your details</h2><p>Who should we send the quote to?</p></div></div>
                    <div className="quote-grid quote-grid--2">
                        <label className="quote-field">Name <b>*</b><input type="text" name="name" autoComplete="name" value={form.name} onChange={handleChange} required /></label>
                        <label className="quote-field">Email address <b>*</b><input type="email" name="email" autoComplete="email" value={form.email} onChange={handleChange} required /></label>
                        <label className="quote-field quote-field--wide">Property address <b>*</b><input type="text" name="address" autoComplete="street-address" value={form.address} onChange={handleChange} required /></label>
                        <label className="quote-field">Preferred date of service <b>*</b><input type="date" name="preferredDate" min={today} value={form.preferredDate} onChange={handleChange} required /></label>
                    </div>
                </section>

                <section className="quote-section">
                    <div className="quote-section__heading"><span>02</span><div><h2>Property details</h2><p>Help us understand the layout.</p></div></div>
                    <div className="quote-grid quote-grid--2">
                        <YesNo name="pets" legend="Did you have any pets?" value={form.pets} onChange={handleChange} />
                        <YesNo name="secondKitchen" legend="Extra kitchenette / second kitchen?" value={form.secondKitchen} onChange={handleChange} />
                        <label className="quote-range quote-field--wide"><span>How long did you live in this property? <b>*</b></span><output>{form.yearsAtProperty === 5 ? '5+ years' : `${form.yearsAtProperty} ${form.yearsAtProperty === 1 ? 'year' : 'years'}`}</output><input type="range" name="yearsAtProperty" min="0" max="5" step="1" value={form.yearsAtProperty} onChange={handleChange} /><span className="quote-range__ends"><i>0</i><i>5+ years</i></span></label>
                        {countFields.slice(0, 4).map(([name, label]) => <NumberControl key={name} name={name} label={label} value={form[name]} onChange={updateField} />)}
                        <YesNo name="furnished" legend="Is the property furnished?" value={form.furnished} onChange={handleChange} />
                        <YesNo name="separateLaundry" legend="Is there a separate laundry?" value={form.separateLaundry} onChange={handleChange} />
                        <YesNo name="garage" legend="Is there a garage?" value={form.garage} onChange={handleChange} />
                        <NumberControl name="outdoorAreas" label={countFields[5][1]} value={form.outdoorAreas} onChange={updateField} />
                    </div>
                </section>

                <section className="quote-section">
                    <div className="quote-section__heading"><span>03</span><div><h2>Walls, windows & blinds</h2><p>Choose the quantities that best match the property.</p></div></div>
                    <label className="quote-range"><span>On a scale of 1 to 5, what kind of clean will your walls need? <b>*</b></span><output>{form.wallClean} / 5</output><input type="range" name="wallClean" min="1" max="5" step="1" value={form.wallClean} onChange={handleChange} /><span className="quote-range__ends"><i>Light clean</i><i>Heavy clean</i></span></label>
                    <NumberControl name="windows" label={countFields[4][1]} value={form.windows} onChange={updateField} />
                    <fieldset className="quote-picture-group">
                        <legend>Types of blinds and how many <b>*</b></legend>
                        <div className="quote-picture-grid">
                            {blindTypes.map((blind) => <article className="quote-picture-card" key={blind.name}><img src={blind.image} alt={blind.label} /><NumberControl compact name={blind.name} label={blind.label} value={form[blind.name]} onChange={updateField} /></article>)}
                        </div>
                    </fieldset>
                    <div className="quote-louvre">
                        <img src={glassLouvres} alt="Glass louvre window" />
                        <NumberControl name="louvres" label="How many glass louvres?" value={form.louvres} onChange={updateField} />
                    </div>
                </section>

                <section className="quote-section">
                    <div className="quote-section__heading"><span>04</span><div><h2>Optional extras</h2><p>Select everything that applies.</p></div></div>
                    <fieldset className="quote-extras">
                        <legend>Please select any extras</legend>
                        <div className="quote-extras__grid">
                            {['Fridge', 'Microwave', 'BBQ', 'Pool glass fence', 'Kitchenware / fully equipped kitchen', 'Other'].map((extra) => <label key={extra}><input type="checkbox" value={extra} checked={form.extras.includes(extra)} onChange={toggleExtra} /><span>{extra}</span></label>)}
                        </div>
                        <label className={`quote-field quote-other${form.extras.includes('Other') ? '' : ' quote-other--disabled'}`}>Describe the other extra<input type="text" name="otherExtra" value={form.otherExtra} onChange={handleChange} disabled={!form.extras.includes('Other')} required={form.extras.includes('Other')} /></label>
                        <p className="quote-disclaimer">If you need an extra not listed, your quote will need to be manually revised and will not be sent automatically.</p>
                    </fieldset>
                    <YesNo name="steamCleaning" legend="Do you wish to receive the details of a trusted steam cleaning contractor?" value={form.steamCleaning} onChange={handleChange} optional />
                </section>

                <div className="quote-submit">
                    <button type="submit">Submit quote request <span aria-hidden="true">→</span></button>
                    <p>Your information will only be used to prepare and respond to your quote request.</p>
                    {submitted && <div className="quote-success" role="status"><strong>Your quote form is complete.</strong><span>The front end is working and ready to connect to your backend.</span></div>}
                </div>
            </form>
        </main>
    )
}

export default GetQuote

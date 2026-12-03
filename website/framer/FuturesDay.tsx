// Headcorn International Airshow: the whole Futures & Arrivals Day page body.
// Framer code component. Assets > Code > + > New component, name it
// FuturesDay, replace everything with this file, save.
//
// On /futures: delete everything between the site header and the footer on
// ALL THREE breakpoints (Desktop, Tablet, Phone), then drag FuturesDay in
// once on Desktop. Width: Fill. Height: Fit content. It resizes itself for
// tablet and phone, so there is one copy of every word on the page.
//
// Then, in the right-hand panel, pick the photos from your assets:
//   Hero image      -> IMG 3399 2 (schoolchildren at the fence)
//   Veterans image  -> CY with Vets
//   Partner images  -> the three existing card photos
// Everything else is already filled in. Text, prices, links, stats and FAQs
// can all be edited in the panel.

import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer"

type Img = { src?: string; alt?: string } | string | undefined

interface Partner {
    image?: Img
    tag: string
    name: string
    link: string
}
interface Stat {
    value: string
    label: string
}
interface Faq {
    q: string
    a: string
}

interface Props {
    heroImage?: Img
    veteransImage?: Img
    eyebrow: string
    title: string
    lede: string
    price: string
    bookingUrl: string
    ticketsUrl: string
    contactUrl: string
    startIso: string
    statsLabel: string
    stats: Stat[]
    partners: Partner[]
    faqs: Faq[]
    showCountdown: boolean
    style?: React.CSSProperties
}

function src(i: Img): string | undefined {
    if (!i) return undefined
    return typeof i === "string" ? i : i.src
}

function useCountdown(iso: string, on: boolean) {
    const [now, setNow] = React.useState<number | null>(null)
    React.useEffect(() => {
        if (!on) return
        setNow(Date.now())
        const t = window.setInterval(() => setNow(Date.now()), 1000)
        return () => window.clearInterval(t)
    }, [on])
    if (now === null) return null
    const ms = Math.max(0, new Date(iso).getTime() - now)
    const s = Math.floor(ms / 1000)
    return {
        d: Math.floor(s / 86400),
        h: Math.floor((s % 86400) / 3600),
        m: Math.floor((s % 3600) / 60),
        s: s % 60,
    }
}

const Check = () => (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <circle cx="10" cy="10" r="10" fill="#D40F0F" />
        <path d="M5.5 10.3l3 3 6-6.4" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

const Plane = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path fill="currentColor" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
    </svg>
)

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 */
export default function FuturesDay(p: Props) {
    const isStatic = useIsStaticRenderer()
    const cd = useCountdown(p.startIso, p.showCountdown && !isStatic)
    const hero = src(p.heroImage)
    const vets = src(p.veteransImage)
    const pad = (n: number) => String(n).padStart(2, "0")

    const ld = {
        "@context": "https://schema.org",
        "@type": "Event",
        name: "Futures & Arrivals Day 2027, Headcorn International Airshow",
        startDate: "2027-06-25T10:00:00+01:00",
        endDate: "2027-06-25",
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: {
            "@type": "Place",
            name: "Headcorn Aerodrome",
            address: {
                "@type": "PostalAddress",
                streetAddress: "Shenley Road",
                addressLocality: "Headcorn",
                addressRegion: "Kent",
                postalCode: "TN27 9HX",
                addressCountry: "GB",
            },
        },
        organizer: { "@type": "Organization", name: "AMP Productions Limited", url: "https://headcornairshow.com/" },
        offers: {
            "@type": "Offer",
            price: p.price.replace(/[^0-9.]/g, "") || "10.00",
            priceCurrency: "GBP",
            availability: "https://schema.org/InStock",
            url: p.bookingUrl,
        },
        superEvent: { "@id": "https://headcornairshow.com/#event2027" },
    }
    const faqLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    }

    return (
        <div className="hiafd" style={p.style}>
            <style>{css}</style>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

            {/* HERO */}
            <section className="hiafd-hero">
                {hero ? <img className="hiafd-hero-img" src={hero} alt="Schoolchildren at the crowd line watching aircraft at Headcorn Aerodrome" /> : <div className="hiafd-hero-img hiafd-noimg" />}
                <div className="hiafd-hero-shade" />
                <div className="hiafd-wrap hiafd-hero-in">
                    <div className="hiafd-pill">
                        <span className="hiafd-dot" />
                        {p.eyebrow}
                    </div>
                    <h1 className="hiafd-h1">{p.title}</h1>
                    <p className="hiafd-lede">{p.lede}</p>
                    <div className="hiafd-ctas">
                        <a className="hiafd-btn hiafd-btn-red" href={p.bookingUrl}>
                            Book Friday tickets - {p.price}
                        </a>
                        <a className="hiafd-btn hiafd-btn-ghost" href="#hiafd-free">
                            Who comes free?
                        </a>
                    </div>
                    {p.showCountdown && (
                        <div className="hiafd-cd" aria-label="Countdown to Futures & Arrivals Day">
                            {[
                                [cd ? cd.d : "--", "DAYS"],
                                [cd ? pad(cd.h) : "--", "HRS"],
                                [cd ? pad(cd.m) : "--", "MINS"],
                                [cd ? pad(cd.s) : "--", "SECS"],
                            ].map(([v, l]) => (
                                <div key={l as string}>
                                    <b>{v}</b>
                                    <small>{l}</small>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* FACT STRIP */}
            <section className="hiafd-facts" aria-label="Key facts">
                <div className="hiafd-wrap hiafd-facts-in">
                    <div><small>DATE</small><b>Fri 25 June 2027</b></div>
                    <div><small>GATES</small><b>10am</b></div>
                    <div><small>TICKETS</small><b>{p.price}, e-ticket</b></div>
                    <div><small>FREE</small><b>Veterans and schools</b></div>
                    <div><small>WHERE</small><b>Headcorn Aerodrome, Kent</b></div>
                </div>
            </section>

            {/* WHAT'S ON */}
            <section className="hiafd-sec">
                <div className="hiafd-wrap hiafd-split">
                    <div>
                        <div className="hiafd-eyebrow">THE DAY BEFORE THE SHOW</div>
                        <h2 className="hiafd-h2">WATCH THE AIRSHOW <em>ARRIVE.</em></h2>
                        <p className="hiafd-p">
                            On the Friday before the Headcorn International Airshow, the display aircraft fly in to Headcorn Aerodrome. Pilots
                            rehearse, crews prepare, and the field fills up. It's a quieter, closer day, and it's built around the next generation
                            and the generation who flew before them.
                        </p>
                    </div>
                    <ul className="hiafd-list">
                        <li><Check /><span><b>Watch them land.</b> Display aircraft arrive through the day.</span></li>
                        <li><Check /><span><b>See the rehearsals.</b> Flying practice before the weekend crowds.</span></li>
                        <li><Check /><span><b>Meet the people.</b> Pilots, crews, engineers and enthusiasts.</span></li>
                        <li><Check /><span><b>Learn something.</b> Stands and activities for schools and young people.</span></li>
                        <li><Check /><span><b>Room to breathe.</b> A relaxed, grass-airfield day with space for photos.</span></li>
                    </ul>
                </div>
            </section>

            {/* TICKETS */}
            <section className="hiafd-sec hiafd-grey" id="hiafd-free">
                <div className="hiafd-wrap">
                    <div className="hiafd-eyebrow">TICKETS</div>
                    <h2 className="hiafd-h2">ONE PRICE. <em>SOME GO FREE.</em></h2>
                    <div className="hiafd-cards">
                        <a className="hiafd-card" href={p.bookingUrl}>
                            <span className="hiafd-badge">INSTANT E-TICKET</span>
                            <h3>FRIDAY TICKET</h3>
                            <div className="hiafd-price"><span>{p.price}</span> PP</div>
                            <ul>
                                <li><b>All day</b> at Headcorn Aerodrome from 10am.</li>
                                <li><b>Arrivals and rehearsals</b> as the aircraft fly in.</li>
                                <li><b>Book in advance.</b> No sales on the gate.</li>
                            </ul>
                            <span className="hiafd-btn hiafd-btn-red hiafd-btn-full">Book Friday tickets</span>
                        </a>
                        <a className="hiafd-card" href={p.contactUrl}>
                            <span className="hiafd-badge hiafd-badge-navy">FREE</span>
                            <h3>VETERANS</h3>
                            <div className="hiafd-price"><span>Free</span></div>
                            <ul>
                                <li><b>Free entry</b> for veterans with valid ID.</li>
                                <li><b>The day is built around you</b> and the young people who come to meet you.</li>
                                <li><b>Questions?</b> Get in touch before you come.</li>
                            </ul>
                            <span className="hiafd-btn hiafd-btn-navy hiafd-btn-full">Contact us</span>
                        </a>
                        <a className="hiafd-card" href={p.contactUrl}>
                            <span className="hiafd-badge hiafd-badge-navy">FREE</span>
                            <h3>SCHOOLS</h3>
                            <div className="hiafd-price"><span>Free</span></div>
                            <ul>
                                <li><b>Free for schoolchildren</b>, with support from the aerodrome and local community grants.</li>
                                <li><b>Stands and activities</b> on aviation, science and careers.</li>
                                <li><b>Teachers:</b> contact us to bring a group.</li>
                            </ul>
                            <span className="hiafd-btn hiafd-btn-navy hiafd-btn-full">Book a school group</span>
                        </a>
                    </div>
                    <p className="hiafd-note">Futures & Arrivals Day is a separate ticket. Airshow weekend tickets are on the <a href={p.ticketsUrl}>tickets page</a>.</p>
                </div>
            </section>

            {/* STATS */}
            <section className="hiafd-stats">
                <div className="hiafd-wrap">
                    <div className="hiafd-eyebrow hiafd-eyebrow-light">{p.statsLabel}</div>
                    <div className="hiafd-stats-in">
                        {p.stats.map((s, i) => (
                            <div key={i}>
                                <b>{s.value}</b>
                                <small>{s.label}</small>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* VETERANS BAND */}
            <section className="hiafd-vets">
                {vets ? <img src={vets} alt="Second World War veterans at Headcorn Aerodrome" /> : <div className="hiafd-noimg" />}
                <div className="hiafd-vets-shade" />
                <div className="hiafd-wrap hiafd-vets-in">
                    <div className="hiafd-eyebrow hiafd-eyebrow-light">FUTURES MEETS HISTORY</div>
                    <h2 className="hiafd-h2 hiafd-light">VETERANS COME <em>FREE.</em></h2>
                    <p className="hiafd-p hiafd-light">Young people meet the generation who served, on an airfield that was itself a wartime landing ground.</p>
                </div>
            </section>

            {/* PARTNERS */}
            <section className="hiafd-sec">
                <div className="hiafd-wrap">
                    <div className="hiafd-eyebrow">WITH THANKS TO</div>
                    <h2 className="hiafd-h2">ON THE FIELD <em>ON FRIDAY.</em></h2>
                    <div className="hiafd-partners">
                        {p.partners.map((pt, i) => {
                            const s = src(pt.image)
                            return (
                                <a key={i} className="hiafd-partner" href={pt.link} target="_blank" rel="noopener">
                                    <div className="hiafd-partner-img">{s ? <img src={s} alt={pt.name} /> : <div className="hiafd-noimg" />}</div>
                                    <small>{pt.tag}</small>
                                    <b>{pt.name}</b>
                                </a>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="hiafd-sec hiafd-grey">
                <div className="hiafd-wrap hiafd-faqwrap">
                    <div className="hiafd-eyebrow">FUTURES & ARRIVALS DAY</div>
                    <h2 className="hiafd-h2">QUESTIONS</h2>
                    <div className="hiafd-faq">
                        {p.faqs.map((f, i) => (
                            <details key={i} open={i === 0}>
                                <summary>{f.q}</summary>
                                <p>{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="hiafd-cta">
                <div className="hiafd-wrap hiafd-cta-in">
                    <div>
                        <h2 className="hiafd-h2 hiafd-light">THEN COME BACK <em>FOR THE SHOW.</em></h2>
                        <p className="hiafd-p hiafd-light">Headcorn International Airshow, Saturday 26 and Sunday 27 June 2027. General Admission from £30. Children 5 and under go free.</p>
                    </div>
                    <div className="hiafd-cta-btns">
                        <a className="hiafd-btn hiafd-btn-white" href={p.bookingUrl}><Plane /> Friday tickets - {p.price}</a>
                        <a className="hiafd-btn hiafd-btn-outline" href={p.ticketsUrl}>Weekend tickets</a>
                    </div>
                </div>
            </section>
        </div>
    )
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap');
.hiafd{width:100%;background:#fff;color:#0A1543;font-family:Inter,system-ui,sans-serif;container-type:inline-size;overflow:hidden}
.hiafd *{box-sizing:border-box}
.hiafd a{color:inherit}
.hiafd-wrap{width:100%;max-width:1200px;margin:0 auto;padding:0 40px}
.hiafd-noimg{width:100%;height:100%;background:linear-gradient(135deg,#1b2a6b,#0A1543)}
.hiafd-hero{position:relative;min-height:640px;display:flex;align-items:flex-end;color:#fff}
.hiafd-hero-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:hiafdZoom 14s ease-out both}
.hiafd-hero-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,21,67,.15) 0%,rgba(10,21,67,.35) 40%,rgba(5,10,36,.92) 100%)}
.hiafd-hero-in{position:relative;padding-top:140px;padding-bottom:48px}
.hiafd-pill{display:inline-flex;align-items:center;gap:10px;background:rgba(10,21,67,.85);border:1px solid rgba(255,255,255,.25);border-radius:99px;padding:8px 16px;font:600 13px Oswald,sans-serif;letter-spacing:.14em;text-transform:uppercase}
.hiafd-dot{width:9px;height:9px;border-radius:50%;background:#D40F0F;box-shadow:0 0 0 0 rgba(212,15,15,.7);animation:hiafdPulse 1.8s infinite}
.hiafd-h1{font:700 clamp(44px,8.4cqi,104px)/0.95 Oswald,sans-serif;text-transform:uppercase;margin:18px 0 14px;letter-spacing:.005em;max-width:12ch}
.hiafd-lede{font-size:clamp(17px,1.9cqi,21px);line-height:1.5;max-width:46ch;margin:0 0 26px;color:#E6E9F5}
.hiafd-ctas,.hiafd-cta-btns{display:flex;flex-wrap:wrap;gap:12px}
.hiafd-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:50px;padding:0 24px;border-radius:6px;font:600 17px Oswald,sans-serif;letter-spacing:.08em;text-transform:uppercase;text-decoration:none;transition:transform .15s,background .15s}
.hiafd-btn:hover{transform:translateY(-2px)}
.hiafd-btn-red{background:#D40F0F;color:#fff!important}
.hiafd-btn-red:hover{background:#b30c0c}
.hiafd-btn-navy{background:#0A1543;color:#fff!important}
.hiafd-btn-ghost{border:2px solid rgba(255,255,255,.8);color:#fff!important}
.hiafd-btn-white{background:#fff;color:#D40F0F!important}
.hiafd-btn-outline{border:2px solid #fff;color:#fff!important}
.hiafd-btn-full{width:100%;margin-top:auto}
.hiafd-cd{display:flex;gap:10px;margin-top:28px}
.hiafd-cd div{min-width:72px;padding:10px 8px;border:1px solid rgba(212,15,15,.8);border-radius:6px;background:rgba(10,21,67,.7);text-align:center}
.hiafd-cd b{display:block;font:600 28px Oswald,sans-serif;font-variant-numeric:tabular-nums}
.hiafd-cd small{font:500 11px Oswald,sans-serif;letter-spacing:.16em;color:#C8CEE6}
.hiafd-facts{background:#0A1543;color:#fff;border-top:4px solid #D40F0F}
.hiafd-facts-in{display:grid;grid-template-columns:repeat(5,1fr)}
.hiafd-facts-in div{padding:22px 18px;border-left:1px solid rgba(255,255,255,.12)}
.hiafd-facts-in div:first-child{border-left:0;padding-left:0}
.hiafd-facts small{display:block;font:600 12px Oswald,sans-serif;letter-spacing:.18em;color:#FF6B6B;margin-bottom:4px}
.hiafd-facts b{font:500 18px Oswald,sans-serif;letter-spacing:.02em}
.hiafd-sec{padding:96px 0}
.hiafd-grey{background:#F3F4F8}
.hiafd-eyebrow{font:600 13px Oswald,sans-serif;letter-spacing:.2em;color:#D40F0F;margin-bottom:12px}
.hiafd-eyebrow-light{color:#FF6B6B}
.hiafd-h2{font:700 clamp(34px,5cqi,60px)/1 Oswald,sans-serif;text-transform:uppercase;margin:0 0 22px}
.hiafd-h2 em{font-style:normal;color:#D40F0F}
.hiafd-light{color:#fff}
.hiafd-p{font-size:18px;line-height:1.65;margin:0;color:#2B3466;max-width:60ch}
.hiafd-p.hiafd-light{color:#E6E9F5}
.hiafd-split{display:grid;grid-template-columns:1.1fr 1fr;gap:64px;align-items:start}
.hiafd-list{list-style:none;margin:0;padding:0;display:grid;gap:14px}
.hiafd-list li{display:flex;gap:14px;align-items:flex-start;font-size:17px;line-height:1.5;padding:16px 18px;background:#F3F4F8;border-radius:8px;border-left:4px solid #D40F0F}
.hiafd-list svg{flex:none;margin-top:3px}
.hiafd-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:10px}
.hiafd-card{position:relative;display:flex;flex-direction:column;background:#fff;border-radius:10px;padding:30px 26px 26px;text-decoration:none;box-shadow:0 1px 0 rgba(10,21,67,.08),0 10px 30px -12px rgba(10,21,67,.25);border-top:5px solid #D40F0F;transition:transform .2s,box-shadow .2s}
.hiafd-card:nth-child(n+2){border-top-color:#0A1543}
.hiafd-card:hover{transform:translateY(-4px);box-shadow:0 1px 0 rgba(10,21,67,.08),0 18px 40px -14px rgba(10,21,67,.35)}
.hiafd-badge{align-self:flex-start;background:#D40F0F;color:#fff;font:600 12px Oswald,sans-serif;letter-spacing:.14em;padding:5px 10px;border-radius:4px}
.hiafd-badge-navy{background:#0A1543}
.hiafd-card h3{font:700 26px Oswald,sans-serif;margin:16px 0 4px;letter-spacing:.02em}
.hiafd-price{font:500 16px Oswald,sans-serif;color:#5A6390;letter-spacing:.08em;margin-bottom:16px}
.hiafd-price span{font:700 46px Oswald,sans-serif;color:#D40F0F;letter-spacing:0;margin-right:4px}
.hiafd-card:nth-child(n+2) .hiafd-price span{color:#0A1543}
.hiafd-card ul{margin:0 0 24px;padding:0 0 0 18px;display:grid;gap:9px;font-size:16px;line-height:1.5;color:#2B3466}
.hiafd-card li b{color:#0A1543}
.hiafd-note{margin:26px 0 0;font-size:15px;color:#5A6390}
.hiafd-note a{color:#D40F0F;font-weight:600}
.hiafd-stats{background:#050A24;color:#fff;padding:72px 0;background-image:linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);background-size:64px 64px}
.hiafd-stats-in{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.hiafd-stats-in b{display:block;font:700 clamp(56px,9cqi,112px)/1 Oswald,sans-serif;color:#fff}
.hiafd-stats-in div:last-child b{color:#D40F0F}
.hiafd-stats-in small{display:block;font:500 16px Oswald,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#C8CEE6;margin-top:8px}
.hiafd-vets{position:relative;min-height:520px;display:flex;align-items:flex-end}
.hiafd-vets>img,.hiafd-vets>.hiafd-noimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 30%}
.hiafd-vets-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,10,36,.92) 0%,rgba(5,10,36,.8) 40%,rgba(5,10,36,.2) 70%,rgba(5,10,36,0) 85%)}
.hiafd-vets-in{position:relative;padding-top:80px;padding-bottom:64px}
.hiafd-vets-in .hiafd-p{max-width:40ch}
.hiafd-partners{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.hiafd-partner{display:block;text-decoration:none;background:#F3F4F8;border-radius:10px;overflow:hidden;padding-bottom:18px;transition:transform .2s}
.hiafd-partner:hover{transform:translateY(-4px)}
.hiafd-partner-img{aspect-ratio:4/3;overflow:hidden;margin-bottom:14px}
.hiafd-partner-img img{width:100%;height:100%;object-fit:cover}
.hiafd-partner small{display:block;padding:0 18px;font:600 12px Oswald,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#D40F0F}
.hiafd-partner b{display:block;padding:4px 18px 0;font:600 22px Oswald,sans-serif}
.hiafd-faqwrap{max-width:860px}
.hiafd-faq{display:grid;gap:10px}
.hiafd-faq details{background:#fff;border-radius:8px;border:1px solid #E1E4EF}
.hiafd-faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:16px;align-items:center;padding:18px 22px;font:600 19px Oswald,sans-serif;letter-spacing:.02em;min-height:56px}
.hiafd-faq summary::-webkit-details-marker{display:none}
.hiafd-faq summary:after{content:'+';font:400 28px Oswald,sans-serif;color:#D40F0F;transition:transform .2s;flex:none}
.hiafd-faq details[open] summary:after{transform:rotate(45deg)}
.hiafd-faq p{margin:0;padding:0 22px 20px;font-size:17px;line-height:1.6;color:#2B3466}
.hiafd-cta{background:#D40F0F;color:#fff;padding:72px 0}
.hiafd-cta-in{display:flex;justify-content:space-between;align-items:center;gap:40px}
.hiafd-cta .hiafd-h2 em{color:#0A1543}
.hiafd-cta .hiafd-p{max-width:52ch}
.hiafd-cta-btns{flex:none}
@keyframes hiafdZoom{from{transform:scale(1.07)}to{transform:scale(1)}}
@keyframes hiafdPulse{0%{box-shadow:0 0 0 0 rgba(212,15,15,.7)}70%{box-shadow:0 0 0 10px rgba(212,15,15,0)}100%{box-shadow:0 0 0 0 rgba(212,15,15,0)}}
@media (prefers-reduced-motion:reduce){.hiafd-hero-img,.hiafd-dot{animation:none}.hiafd-btn,.hiafd-card,.hiafd-partner{transition:none}}
@container (max-width:1000px){
 .hiafd-wrap{padding:0 28px}
 .hiafd-facts-in{grid-template-columns:repeat(3,1fr)}
 .hiafd-facts-in div:nth-child(4){border-left:0;padding-left:0}
 .hiafd-split{grid-template-columns:1fr;gap:36px}
 .hiafd-cards{grid-template-columns:1fr 1fr}
 .hiafd-cards .hiafd-card:first-child{grid-column:1/-1}
 .hiafd-cta-in{flex-direction:column;align-items:flex-start}
}
@container (max-width:640px){
 .hiafd-wrap{padding:0 20px}
 .hiafd-hero{min-height:600px}
 .hiafd-hero-in{padding-top:110px;padding-bottom:32px}
 .hiafd-hero-shade{background:linear-gradient(180deg,rgba(10,21,67,.2) 0%,rgba(5,10,36,.75) 30%,rgba(5,10,36,.95) 100%)}
 .hiafd-ctas .hiafd-btn,.hiafd-cta-btns .hiafd-btn{width:100%}
 .hiafd-cta-btns{width:100%}
 .hiafd-cd div{min-width:0;flex:1}
 .hiafd-cd b{font-size:24px}
 .hiafd-facts-in{grid-template-columns:1fr 1fr}
 .hiafd-facts-in div{padding:16px 0;border-left:0;border-top:1px solid rgba(255,255,255,.12)}
 .hiafd-facts-in div:nth-child(-n+2){border-top:0}
 .hiafd-facts-in div:nth-child(even){padding-left:16px;border-left:1px solid rgba(255,255,255,.12)}
 .hiafd-facts-in div:last-child{grid-column:1/-1;padding-left:0;border-left:0}
 .hiafd-facts b{font-size:17px}
 .hiafd-sec{padding:64px 0}
 .hiafd-cards,.hiafd-partners{grid-template-columns:1fr}
 .hiafd-partners{gap:14px}
 .hiafd-partner{display:grid;grid-template-columns:120px 1fr;align-items:center;padding:0;column-gap:16px}
 .hiafd-partner-img{aspect-ratio:1;margin:0;grid-row:1/3}
 .hiafd-partner small{padding:0;align-self:end}
 .hiafd-partner b{padding:2px 0 0;align-self:start;font-size:19px}
 .hiafd-stats-in{gap:12px}
 .hiafd-stats-in small{font-size:12px;letter-spacing:.1em}
 .hiafd-vets{min-height:460px}
 .hiafd-vets-shade{background:linear-gradient(180deg,rgba(5,10,36,0) 25%,rgba(5,10,36,.92) 80%)}
 .hiafd-list li{font-size:16px}
}
`

addPropertyControls(FuturesDay, {
    heroImage: { type: ControlType.ResponsiveImage, title: "Hero image" },
    veteransImage: { type: ControlType.ResponsiveImage, title: "Veterans image" },
    eyebrow: { type: ControlType.String, title: "Eyebrow", defaultValue: "Friday 25 June 2027 · The day before the show" },
    title: { type: ControlType.String, title: "Title (H1)", defaultValue: "Futures & Arrivals Day" },
    lede: {
        type: ControlType.String,
        title: "Intro",
        displayTextArea: true,
        defaultValue:
            "Watch the display aircraft fly in to Headcorn Aerodrome, see the rehearsals, and meet the people behind the airshow. Veterans and schoolchildren come free.",
    },
    price: { type: ControlType.String, title: "Price", defaultValue: "£10" },
    bookingUrl: {
        type: ControlType.Link,
        title: "Booking link",
        defaultValue: "https://shop.weeztix.com/a40d5a68-afc7-4a0a-bf80-5fcd3f65e04b/tickets?shop_code=eq4k7wr5",
    },
    ticketsUrl: { type: ControlType.Link, title: "Tickets page", defaultValue: "/tickets" },
    contactUrl: { type: ControlType.Link, title: "Contact page", defaultValue: "/contact" },
    startIso: { type: ControlType.String, title: "Countdown to", defaultValue: "2027-06-25T10:00:00+01:00" },
    showCountdown: { type: ControlType.Boolean, title: "Countdown", defaultValue: true },
    statsLabel: { type: ControlType.String, title: "Stats label", defaultValue: "LAST YEAR AT FUTURES & ARRIVALS DAY" },
    stats: {
        type: ControlType.Array,
        title: "Stats",
        control: {
            type: ControlType.Object,
            controls: {
                value: { type: ControlType.String, title: "Number" },
                label: { type: ControlType.String, title: "Label" },
            },
        },
        defaultValue: [
            { value: "5+", label: "Schools" },
            { value: "15+", label: "Stands and activities" },
            { value: "350+", label: "Students and veterans" },
        ],
    },
    partners: {
        type: ControlType.Array,
        title: "Partners",
        control: {
            type: ControlType.Object,
            controls: {
                image: { type: ControlType.ResponsiveImage, title: "Image" },
                tag: { type: ControlType.String, title: "Tag" },
                name: { type: ControlType.String, title: "Name" },
                link: { type: ControlType.Link, title: "Link" },
            },
        },
        defaultValue: [
            { tag: "Big cats and conservation", name: "The Big Cat Sanctuary", link: "https://thebigcatsanctuary.org/" },
            {
                tag: "Falcon 2",
                name: "Royal Aeronautical Society",
                link: "https://www.aerosociety.com/careers-education/schools-outreach/the-falcon-2-programme/",
            },
            { tag: "Up close with aircraft", name: "Headcorn Aerodrome", link: "https://headcornaerodrome.co.uk/" },
        ],
    },
    faqs: {
        type: ControlType.Array,
        title: "FAQs",
        control: {
            type: ControlType.Object,
            controls: {
                q: { type: ControlType.String, title: "Question" },
                a: { type: ControlType.String, title: "Answer", displayTextArea: true },
            },
        },
        defaultValue: [
            { q: "When is Futures & Arrivals Day?", a: "Friday 25 June 2027, the day before the Headcorn International Airshow weekend. Gates open at 10am." },
            {
                q: "What can I see on the day?",
                a: "The display aircraft arriving, flying rehearsals, and ground activities as pilots and crews prepare for the weekend. It's a relaxed day with plenty of chances for photos.",
            },
            { q: "How much is it?", a: "£10, booked in advance as an e-ticket. There are no sales on the gate." },
            {
                q: "Who comes free?",
                a: "Veterans with valid ID, and schoolchildren, thanks to support from the aerodrome and local community grants. Teachers can contact us to bring a group.",
            },
            {
                q: "Is this the same ticket as the airshow weekend?",
                a: "No. Futures & Arrivals Day is a separate ticket. Saturday and Sunday tickets are on the tickets page, from £30, and children 5 and under go free.",
            },
        ],
    },
})

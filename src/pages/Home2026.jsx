import { useRef, useState } from 'react'
import { supabase, cmsEnabled as hasSupabase } from '../lib/supabase'
import Pictogram from '../components/Pictogram'
import { useContent } from '../lib/content'
import { mergeTestimonialAvatars } from '../lib/testimonials'

export const quotes = [
  { text: 'Charles delivered a standout speaking engagement that captivated our audience and left a lasting impression. He spoke with authenticity, purpose, and vision.', name: 'Maurice Foley', avatar: '/images/maurice-foley.jpg', role: 'Founder & CEO, Black Travel Expo' },
  { text: 'Charles Shima brought invaluable insights to the Destination Colombia Roadshow 2025 in Vancouver, sharing his expertise with authenticity and passion.', name: 'Juan Sebastian Sanchez Chica', initials: 'JS', role: 'Tourism Specialist, ProColombia Canada' },
  { text: 'Thanks again for appearing on Tour Pro Talks and for bringing so much value to the session.', name: 'Genevieve White', initials: 'GW', role: 'Campion Comms & Coaching, Tour Pro Talks' },
  { text: 'I first had the pleasure of meeting Charles and the 2025 Black Travel Expo. His active involvement in the Black Travel Expo, especially as a panelist, brought invaluable insights to the forefront of the travel industry. He shared not just technical expertise, but also a vision for how technology can break barriers and create more inclusive travel experiences. His business ventures with Tourifique is an inspiration to others in the travel tech space. However, what truly sets Charles apart is his willingness to create community and offer advice to fellow entrepreneurs, movers, shakers, and innovators. He consistently encourages others to embrace bold thinking, reminding us that the most meaningful advances come from those unafraid to challenge the status quo. His guidance has been instrumental for startups like mine. His leadership and mentorship continue to uplift and empower the next generation of travel tech innovators. I could not recommend Charles enough for his thought leadership, wealth of experience, and pivotal insights.', name: 'Franiece Bennett', avatar: '/images/franiece-bennett.jpg', role: 'Founder & CEO, Niecey B Traveling' },
]
const features = [
  { img: '/images/black-business-magazine.png', outlet: 'Black Business Magazine', title: 'Building a Travelpreneurs Ecosystem: Inside Tourifique', href: 'https://blackbusinessmagazine.ca/building-a-travelpreneurs-ecosystem-inside-tourifique/' },
  { img: '/images/voyageatl.png', outlet: 'VoyageATL', title: 'Exploring Life & Business with Charles Shima of Tourifique', href: 'https://voyageatl.com/interview/exploring-life-business-with-charles-shima-of-tourifique/' },
  { img: '/images/travel-trends-podcast.png', outlet: 'Travel Trends Podcast', title: 'Travel Trends Podcast S3E17', href: 'https://www.traveltrendspodcast.com/episodes/an-immigrant-who-built-an-afrocentric-platform-with-charles-shima-chief-storyteller-tourifique' },
  { img: '/images/phocuswright.png', outlet: 'PhocusWire', dark: true, title: 'Chasing a dream to digitalize immersive travel in Africa', href: 'https://www.phocuswire.com/chasing-dream-digitalize-immersive-travel-in-Africa' },
]
async function saveBooking(payload) {
  if (!hasSupabase || !supabase) throw new Error('Booking is not available right now. Please email hello@shimacharles.ca.')
  const { error } = await supabase.from('bookings').insert(payload)
  if (error) throw error
}
export function BookingForm({ kind }) {
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(e) {
    e.preventDefault(); setBusy(true); setStatus('')
    const f = new FormData(e.currentTarget)
    try {
      if (kind === 'speaking') {
        await saveBooking({ name: f.get('name'), email: f.get('email'), organisation: f.get('organization'), preferred_date: f.get('date') || null, booking_type: 'speaking', message: `Audience / theme: ${f.get('theme')}\nWebsite or LinkedIn: ${f.get('link') || ''}` })
      } else {
        await saveBooking({ name: f.get('name'), email: f.get('email'), phone: f.get('whatsapp'), booking_type: 'coaching', message: `Request type: ${f.get('type')}\nLink or nothing built yet: ${f.get('link') || 'Nothing built yet'}\nMessage: ${f.get('message')}\nAcknowledgment: confirmed` })
      }
      e.currentTarget.reset(); setStatus('Thank you. Your request has been received.')
    } catch (err) { setStatus(err.message || 'Something went wrong. Please email hello@shimacharles.ca.') }
    setBusy(false)
  }
  if (kind === 'speaking') return (
    <form className="h26-form" onSubmit={submit}>
      <label>Name<input name="name" required autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <label>Organization<input name="organization" required autoComplete="organization" /></label>
      <label>Event date<input name="date" type="date" /></label>
      <label>Audience / theme<textarea name="theme" required rows="3" /></label>
      <label>Website or LinkedIn<input name="link" type="url" placeholder="https://" /></label>
      <button disabled={busy}>{busy ? 'Sending...' : 'Invite Charles to speak'}</button>
      {status && <p role="status">{status}</p>}
    </form>)
  return (
    <form className="h26-form" onSubmit={submit}>
      <label>Request type<select name="type" required><option value="">Choose one</option><option>Coaching</option><option>Travelpreneur guidance</option><option>Guide follow-up</option></select></label>
      <label>Name<input name="name" required autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <label>WhatsApp<input name="whatsapp" type="tel" autoComplete="tel" /></label>
      <label>Link, or nothing built yet<input name="link" placeholder="Your link, or write: nothing built yet" /></label>
      <label>Message<textarea name="message" required rows="3" /></label>
      <label className="h26-check"><input type="checkbox" required /> I understand this is a request for coaching or guidance, and Charles or his team will reply if it is a fit.</label>
      <button disabled={busy}>{busy ? 'Sending...' : 'Request coaching'}</button>
      {status && <p role="status">{status}</p>}
    </form>)
}
export function GuideForm() {
  const [status, setStatus] = useState('')
  async function submit(e) {
    e.preventDefault(); const f = new FormData(e.currentTarget)
    try { await saveBooking({ name: f.get('name') || 'Free Guide request', email: f.get('email'), booking_type: 'guide', message: 'Free Guide for Aspiring Travelpreneurs request' }); e.currentTarget.reset(); setStatus('Thank you. Your guide request has been received.') }
    catch (err) { setStatus(err.message || 'Please email hello@shimacharles.ca.') }
  }
  return (
    <form className="h26-guide-form" onSubmit={submit}>
      <label>Name<input name="name" autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <button>Get the free guide</button>
      {status && <p role="status">{status}</p>}
    </form>
  )
}
export default function Home2026() {
  return (
    <div className="h26">
      <style>{css}</style>
      <section className="h26-hero">
        <div className="h26-wrap h26-hero-grid">
          <div>
            <p className="h26-eyebrow">Architect of the Travelpreneur Economy</p>
            <h1>Championing the Travelpreneur Economy.</h1>
            <p className="h26-sub">I believe the future of travel is Travel Commerce.</p>
            <p className="h26-line">I'm championing a new economic opportunity at the intersection of travel, content, entrepreneurship and technology.</p>
            <div className="h26-ctas"><a className="h26-btn" href="/speaking">Invite Charles to speak</a><a className="h26-btn ghost" href="/coaching">Coaching and free guide</a></div>
          </div>
          <figure className="h26-portrait"><img src="/images/Charles_Shima_Feature_25_g65b.jpg" alt="Portrait of Charles Shima" /></figure>
        </div>
      </section>
      <TestimonialCarousel />
      <section className="h26-section purple"><div className="h26-wrap">
        <p className="h26-eyebrow">Featured in</p><h2>Conversations and coverage</h2>
        <div className="h26-proof" aria-label="Selected stages and features">
          <div className="h26-wrap"><span>Destination Colombia Roadshow</span><span>Black Innovation Zone</span><span>Black Travel Expo</span><span>Phocuswright</span><span>Founder Games</span></div>
        </div>
        <FeaturedCarousel />
        <div className="h26-listen"><h3>Listen: Travel Trends Podcast S3E17, Charles Shima</h3><p>An Immigrant who Built an Afrocentric Platform — the full interview with Dan Christian (1 hr 17 min).</p><iframe title="Listen: Travel Trends Podcast S3E17, Charles Shima" src="https://embed.podcasts.apple.com/ca/podcast/an-immigrant-who-built-an-afrocentric-platform/id1689330635?i=1000653279455" height="175" loading="lazy" allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write" sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"></iframe><p><a href="https://www.traveltrendspodcast.com/episodes/an-immigrant-who-built-an-afrocentric-platform-with-charles-shima-chief-storyteller-tourifique" target="_blank" rel="noreferrer">Open the official Travel Trends episode</a></p></div>
      </div></section>
      <section className="h26-section cream"><div className="h26-wrap">
        <p className="h26-eyebrow dark">Ways to work together</p><h2>Two ways to work with Charles</h2>
        <div className="h26-grid two">
          <a className="h26-card way-card" href="/speaking"><Pictogram kind="speaking" /><h3>Speaking</h3><p>Keynotes, panels and workshops for tourism boards, conferences and podcasts.</p><span>Explore speaking →</span></a>
          <a className="h26-card way-card" href="/coaching"><Pictogram kind="coaching" /><h3>Coaching</h3><p>Build a travel business with a clear offer and a practical route to revenue.</p><span>Explore coaching →</span></a>
        </div>
      </div></section>
      <section className="h26-section"><div className="h26-wrap">
        <p className="h26-eyebrow dark">Ventures</p><h2>Building the ecosystem</h2>
        <div className="h26-grid two">
          <a className="h26-venture" href="https://tourifique.com" target="_blank" rel="noreferrer"><img className="h26-mascot" src="/images/Mascot.svg" alt="Tourifique bird" /><h3>Tourifique</h3><p>Software helping Travelpreneurs build, grow and scale online travel businesses with reels. For Travelpreneurs and Experience Providers.</p><span>tourifique.com →</span></a>
          <a className="h26-venture h26-venture--zaniheza" href="https://zaniheza.com" target="_blank" rel="noreferrer"><img className="h26-zaniheza" src="/images/zaniheza-logo-standard-profile.png" alt="ZaNiheza" /><p>Social planning app for real-life hangouts.</p><strong>Life happens together.</strong><span>zaniheza.com →</span></a>
        </div>
      </div></section>
      <section className="h26-section purple" id="guide"><div className="h26-wrap">
        <p className="h26-eyebrow">Free guide</p><h2>Free Guide for Aspiring Travelpreneurs</h2><p>Start with the guide, then reach out when you are ready to build.</p><GuideForm />
      </div></section>
    </div>)
}

function FeaturedCarousel() {
  const trackRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0); const [openQuote,setOpenQuote]=useState(null)

  function updateActiveIndex(event) {
    const track = event.currentTarget
    const firstSlide = track.firstElementChild
    if (!firstSlide) return
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
    const index = Math.round(track.scrollLeft / (firstSlide.getBoundingClientRect().width + gap))
    setActiveIndex(Math.min(features.length - 1, index))
  }

  function goToSlide(index) {
    const track = trackRef.current
    const slide = track?.children[index]
    if (!track || !slide) return
    track.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' })
    setActiveIndex(index)
  }

  return (
    <div className="h26-featured-carousel">
      <div
        className="h26-featured-track"
        ref={trackRef}
        onScroll={updateActiveIndex}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured interviews and coverage"
      >
        {features.map((feature, index) => (
          <a
            key={feature.href}
            className="h26-card light h26-featured-card"
            href={feature.href}
            target="_blank"
            rel="noreferrer"
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${features.length}: ${feature.outlet}`}
          >
            <div className={feature.dark ? 'h26-img dark' : 'h26-img'}>
              <img src={feature.img} alt={feature.outlet} loading="lazy" />
            </div>
            <p className="h26-outlet">{feature.outlet}</p>
            <h3>{feature.title}</h3>
            <span>Read or listen →</span>
          </a>
        ))}
      </div>
      <div className="h26-carousel-dots" role="group" aria-label="Choose featured coverage">
        {features.map((feature, index) => (
          <button
            type="button"
            key={feature.href}
            aria-label={`Show featured item ${index + 1} of ${features.length}: ${feature.outlet}`}
            aria-pressed={activeIndex === index}
            className={activeIndex === index ? 'is-active' : ''}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  )
}

function TestimonialCarousel() {
  const trackRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0); const [openQuote,setOpenQuote]=useState(null)
  const { testimonials: cmsTestimonials = [] } = useContent()
  const displayedQuotes = mergeTestimonialAvatars(quotes, cmsTestimonials)

  function updateActiveIndex(event) {
    const track = event.currentTarget
    const firstSlide = track.firstElementChild
    if (!firstSlide) return
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
    const index = Math.round(track.scrollLeft / (firstSlide.getBoundingClientRect().width + gap))
    setActiveIndex(Math.min(displayedQuotes.length - 1, index))
  }

  function goToSlide(index) {
    const track = trackRef.current
    const slide = track?.children[index]
    if (!track || !slide) return
    track.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' })
    setActiveIndex(index)
  }

  return (
    <section className="h26-testimonials" aria-labelledby="h26-testimonials-title">
      <div className="h26-wrap">
        <p className="h26-eyebrow dark">Testimonials</p>
        <h2 id="h26-testimonials-title">What organizers say</h2>
        <div className="h26-testimonial-carousel">
          <div
            className="h26-testimonial-track"
            ref={trackRef}
            onScroll={updateActiveIndex}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Organizer testimonials"
          >
            {displayedQuotes.map((quote, index) => (
              <blockquote
                className="h26-testimonial"
                key={quote.name}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${displayedQuotes.length}`}
              >
                <p className="rx-quote">“{quote.text}”</p><button type="button" className="rx-readmore" onClick={()=>setOpenQuote(quote)}>Read more</button>{openQuote&&openQuote.name===quote.name&&createPortal(<div className="rx-overlay open" onClick={()=>setOpenQuote(null)}><div className="rx-sheet" role="dialog" aria-modal="true" onClick={e=>e.stopPropagation()}><button type="button" className="rx-close" aria-label="Close" onClick={()=>setOpenQuote(null)}>×</button><h3>{quote.name}</h3><blockquote>{quote.text}</blockquote><div className="rx-tfoot"><QuoteAvatar quote={quote}/><span><strong>{quote.name}</strong><small>{quote.role}</small></span></div></div></div>
                <footer>
                  <QuoteAvatar quote={quote} />
                  <span><strong>{quote.name}</strong><small>{quote.role}</small></span>
                </footer>
              </blockquote>
            ))}
          </div>
          <div className="h26-carousel-dots" role="group" aria-label="Choose a testimonial">
            {displayedQuotes.map((quote, index) => (
              <button
                type="button"
                key={quote.name}
                aria-label={`Show testimonial ${index + 1} of ${displayedQuotes.length}: ${quote.name}`}
                aria-pressed={activeIndex === index}
                className={activeIndex === index ? 'is-active' : ''}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function QuoteAvatar({ quote }) {
  const [imageFailed, setImageFailed] = useState(false)
  if (quote.avatar && !imageFailed) {
    return <span className="h26-quote-avatar"><img src={quote.avatar} alt="" loading="lazy" onError={() => setImageFailed(true)} /></span>
  }
  const initials = quote.initials || quote.name.split(' ').map((part) => part[0]).join('')
  return <span className="h26-quote-avatar" aria-hidden="true">{initials}</span>
}

const css = `
.h26{font-family:inherit;color:#2b2b2b;background:#fff8ec;overflow-x:hidden}
.h26-wrap{max-width:1180px;margin:0 auto;padding:0 24px}
.h26-hero{background:linear-gradient(135deg,#3a3a3a 0%,#4b2e63 58%,#5b3a7a 100%);color:#fff8ec;padding:72px 0 64px}
.h26-hero-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:48px;align-items:center}
.h26-eyebrow{letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:#f2b33d;font-size:.82rem;margin:0 0 14px}
.h26-eyebrow.dark{color:#6b3fa0}
.h26 h1{font-size:clamp(2.6rem,6vw,4.8rem);line-height:1.02;margin:0 0 20px}
.h26 h2{font-size:clamp(2rem,4vw,3rem);line-height:1.08;margin:0 0 28px}
.h26-sub{font-size:clamp(1.35rem,2.6vw,2rem);font-weight:700;color:#f2b33d;margin:0 0 16px}
.h26-line{font-size:1.2rem;line-height:1.55}
.h26-bio{line-height:1.7;color:#f3ead8;max-width:620px}
.h26-portrait{margin:0;background:#fff8ec;padding:14px;border-radius:28px;box-shadow:0 24px 60px rgba(0,0,0,.35)}
.h26-portrait img{display:block;width:100%;height:auto;max-height:640px;object-fit:cover;object-position:top center;border-radius:20px}
.h26-ctas{display:flex;flex-wrap:wrap;gap:14px;margin:28px 0}
.h26-btn{background:#f2b33d;color:#2b1a3d;padding:15px 24px;border-radius:999px;font-weight:800;text-decoration:none}
.h26-btn.ghost{background:transparent;color:#fff8ec;border:2px solid #fff8ec}
.h26-topics{display:flex;flex-wrap:wrap;gap:10px}.h26-topics span{border:1px solid rgba(255,248,236,.55);padding:8px 13px;border-radius:999px}
.h26-section{padding:72px 0;background:#fff}
.h26-section.cream{background:#fff8ec}.h26-section.purple{background:#4b2e63;color:#fff8ec}
.h26-testimonials{padding:54px 0;background:#f2eee7;color:#2b1a3d;overflow:hidden}.h26-testimonials h2{margin-bottom:20px}
.h26-testimonial-carousel{max-width:960px;margin:0 auto}
.h26-testimonial-track{position:relative;display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;padding:4px 0 12px}
.h26-testimonial-track::-webkit-scrollbar{display:none}
.h26-testimonial{flex:0 0 calc(100% - 3.25rem);min-width:0;scroll-snap-align:start;background:#fff;border-left:6px solid #f5a623;border-radius:16px;padding:clamp(20px,4vw,32px);margin:0;color:#2b1a3d;box-shadow:0 10px 28px rgba(30,29,34,.1)}
.h26-testimonial>p{font-size:clamp(1rem,1.8vw,1.2rem);line-height:1.65;color:#3e3a42}
.h26-testimonial footer{display:flex;align-items:center;gap:14px;margin-top:20px}
.h26-testimonial footer>span:last-child{display:grid;gap:3px;line-height:1.4}.h26-testimonial footer small{color:#5c5a63;font-size:.92rem}
.h26-quote-avatar{display:flex;align-items:center;justify-content:center;flex:0 0 64px;width:64px;height:64px;overflow:hidden;border-radius:50%;border:3px solid #f5a623;background:#efe7dc;color:#3b2a63;font-size:1.1rem;font-weight:800;line-height:1;text-align:center}
.h26-quote-avatar img{display:block;width:100%;height:100%;object-fit:cover;border-radius:50%}
.h26-carousel-dots{display:flex;justify-content:center;align-items:center;gap:10px;padding:12px}
.h26-carousel-dots button{width:10px;height:10px;padding:0;border:0;border-radius:50%;background:#a49baa;cursor:pointer}
.h26-carousel-dots button.is-active{width:24px;border-radius:99px;background:#5b2cb4}
.h26-carousel-dots button:focus-visible{outline:2px solid #5b2cb4;outline-offset:3px}
.h26-featured-carousel{max-width:100%;margin:0 auto}
.h26-featured-track{position:relative;display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;padding:4px 0 12px}
.h26-featured-track::-webkit-scrollbar{display:none}
.h26-featured-card{display:flex;flex-direction:column;gap:10px;flex:0 0 min(340px,calc(100% - 3.25rem));min-width:0;scroll-snap-align:start}
.h26-featured-card .h26-img{width:100%;min-height:180px}
.h26-featured-card .h26-outlet{margin:0}
.h26-featured-card h3{margin:0}
.h26-featured-card>span{margin-top:auto;color:#5b2cb4;font-weight:800}
.h26-proof{background:#f5a623;color:#2b1a3d;padding:16px 0;font-weight:800}.h26-proof .h26-wrap{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 26px;text-align:center}
.h26-grid{display:grid;gap:22px}.h26-grid.stages{grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}.h26-grid.three{grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}.h26-grid.two{grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}.h26-grid.align{align-items:start}
.h26-card{background:#fff;border-radius:20px;padding:18px;text-decoration:none;color:#2b1a3d;}.h26-card.light,.h26-card.light h3{color:#2b1a3d}.h26-card.light p{color:#444}.h26-listen{margin-top:28px;background:#fff;color:#2b1a3d;border-radius:20px;padding:24px;box-shadow:0 10px 30px rgba(0,0,0,.18)}.h26-listen h3{color:#2b1a3d;margin:0 0 8px;font-size:1.4rem;line-height:1.3}.h26-listen p{color:#444;line-height:1.6}.h26-listen iframe{width:100%;max-width:100%;border:0;border-radius:12px;display:block}.h26-listen a{color:#6b3fa0;font-weight:700}.h26-card-orig{box-shadow:0 10px 30px rgba(75,46,99,.12);min-width:0}
.way-card{display:flex;flex-direction:column;align-items:flex-start;gap:12px;min-height:100%}.way-card .pictogram{align-self:center;width:min(100%,220px);height:160px}.way-card p{color:#444;max-width:55ch}.way-card span{margin-top:auto;color:#5b2cb4;font-weight:800}
.h26-card h3{line-height:1.3}.h26-img{background:#fff;border-radius:14px;min-height:150px;display:flex;align-items:center;justify-content:center;overflow:hidden}
.h26-img img{max-width:100%;max-height:210px;width:auto;height:auto;object-fit:contain;display:block}
.h26-quote{background:#fff8ec;border-left:6px solid #f2b33d;border-radius:16px;padding:26px;margin:0;line-height:1.65}
.h26-quote footer{display:flex;flex-direction:column;margin-top:18px}.h26-quote span{color:#666}
.h26-img.dark{background:#232323;padding:18px;box-sizing:border-box}.h26-img.dark img{max-width:86%}.h26-outlet{font-weight:800;color:#6b3fa0;text-transform:uppercase;letter-spacing:.08em;font-size:.8rem}
.h26-venture{display:flex;flex-direction:column;align-items:flex-start;gap:12px;background:#fff;border-radius:22px;padding:28px;box-shadow:0 10px 30px rgba(75,46,99,.12);min-width:0;text-decoration:none;color:#2b1a3d}.h26-venture h3{font-size:1.7rem}.h26-venture p{color:#444;line-height:1.6}.h26-venture>span{color:#5b2cb4;font-weight:800}.h26-mascot{width:100%;height:230px;object-fit:contain;object-position:left center}.h26-venture--zaniheza{background:#171d35;color:#fff8ec;align-items:center;text-align:center}.h26-venture--zaniheza p{color:#fff8ec}.h26-venture--zaniheza strong{color:#f5a623;font-size:1.3rem}.h26-venture--zaniheza>span{color:#f5a623}.h26-zaniheza{width:100%;height:auto;aspect-ratio:2.4/1;object-fit:cover;object-position:center;border-radius:18px;background:#fff8ec}
.h26-logo{max-width:240px;max-height:90px;width:auto;height:auto;object-fit:contain}
.h26-logo-fallback{display:flex;align-items:center;gap:14px;font-size:2rem;color:#4b2e63}.h26-logo-fallback img{width:64px;height:64px;object-fit:contain}
.h26-strip{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}.h26-strip span{background:#f3ead8;padding:9px 13px;border-radius:999px;font-weight:700}
.h26-form{display:grid;gap:16px;background:#fff;padding:28px;border-radius:22px;box-shadow:0 12px 34px rgba(75,46,99,.14)}
.h26-form label{display:grid;gap:7px;font-weight:700}
.h26-form label:not(.h26-check){grid-template-columns:1fr}
.h26-form input,.h26-form select,.h26-form textarea,.h26-guide-form input{width:100%;box-sizing:border-box;padding:13px 14px;border:1px solid #cfc4d8;border-radius:12px;font:inherit;background:#fff;color:#2b2b2b}
.h26-form button,.h26-guide-form button{width:100%;background:#4b2e63;color:#fff8ec;border:0;padding:15px 22px;border-radius:999px;font-weight:800;cursor:pointer;font:inherit}
.h26-check{display:flex!important;grid-template-columns:auto 1fr;align-items:start;font-weight:500!important;line-height:1.45}.h26-check input{width:auto;margin-top:4px}
.h26-guide-form{display:grid;gap:12px;max-width:760px}.h26-guide-form label{display:grid;grid-template-columns:1fr;gap:7px;font-weight:700}.h26-guide-form input{width:100%;min-width:0;box-sizing:border-box}.h26-guide-form button{background:#f2b33d;color:#2b1a3d}
@media(max-width:820px){.h26-hero{padding:44px 0}.h26-hero-grid{grid-template-columns:1fr;gap:30px}.h26-section{padding:52px 0}.h26-wrap{padding:0 18px}.h26-form{padding:20px}.h26-ctas{flex-direction:column;align-items:stretch}.h26-ctas a{text-align:center}.h26-grid.two{grid-template-columns:1fr}}
`
import {createPortal} from 'react-dom'

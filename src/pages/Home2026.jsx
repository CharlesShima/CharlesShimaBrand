import React, { useEffect, useState } from 'react'
import { supabase, cmsEnabled as hasSupabase } from '../lib/supabase'

const stages = [
  { img: '/images/procolombia-banner.png', title: 'Destination Colombia Roadshow', sub: 'ProColombia Vancouver Summit' },
  { img: '/images/black-innovation-zone-web-summit.jpg', title: 'Black Innovation Zone at Web Summit Vancouver', sub: 'Presented by BC Community Alliance', href: 'https://bccommunityalliance.com/upcoming-event-web-summit-x-black-innovation-zone/' },
  { img: '/images/black-travel-expo-2025-poster.webp', title: 'Black Travel Expo', sub: 'Atlanta' },
  { img: '/images/phocuswright.png', title: 'Phocuswright', sub: 'Recipient Of The Philip C. Wolf Memorial Scholarship', href: 'https://www.phocuswrightconference.com/Attend/The-Philip-Wolf-Memorial-Scholarship' },
  { img: '/images/founder-games.jpg', title: 'Founder Games Season 2', sub: 'Founder stage' },
]
export const quotes = [
  { text: 'Charles delivered a standout speaking engagement that captivated our audience and left a lasting impression. He spoke with authenticity, purpose, and vision.', name: 'Maurice Foley', avatar: '/images/testimonial-maurice-foley.jpg?v=2', role: 'Founder & CEO, Black Travel Expo' },
  { text: 'Charles Shima brought invaluable insights to the Destination Colombia Roadshow 2025 in Vancouver, sharing his expertise with authenticity and passion.', name: 'Juan Sebastian Sanchez Chica', initials: 'JS', role: 'Tourism Specialist, ProColombia Canada' },
  { text: 'Thanks again for appearing on Tour Pro Talks and for bringing so much value to the session.', name: 'Genevieve White', initials: 'GW', role: 'Campion Comms & Coaching, Tour Pro Talks' },   { text: 'What truly sets Charles apart is his willingness to create community and offer advice to fellow entrepreneurs, movers, shakers, and innovators. I could not recommend Charles enough for his thought leadership, wealth of experience, and pivotal insights.', full: 'I first had the pleasure of meeting Charles and the 2025 Black Travel Expo. His active involvement in the Black Travel Expo, especially as a panelist, brought invaluable insights to the forefront of the travel industry. He shared not just technical expertise, but also a vision for how technology can break barriers and create more inclusive travel experiences. His business ventures with Tourifique is an inspiration to others in the travel tech space. However, what truly sets Charles apart is his willingness to create community and offer advice to fellow entrepreneurs, movers, shakers, and innovators. He consistently encourages others to embrace bold thinking, reminding us that the most meaningful advances come from those unafraid to challenge the status quo. His guidance has been instrumental for startups like mine. His leadership and mentorship continue to uplift and empower the next generation of travel tech innovators. I could not recommend Charles enough for his thought leadership, wealth of experience, and pivotal insights.', name: 'Franiece Bennett', avatar: '/images/niecey-b-traveling.jpg', role: 'Founder & CEO of Niecey B Traveling · Speaking audience' },
]
const features = [
  { img: '/images/black-business-magazine.png', outlet: 'Black Business Magazine', title: 'Building a Travelpreneurs Ecosystem: Inside Tourifique', href: 'https://blackbusinessmagazine.ca/building-a-travelpreneurs-ecosystem-inside-tourifique/' },
  { img: '/images/voyageatl.png', outlet: 'VoyageATL', title: 'Exploring Life & Business with Charles Shima of Tourifique', href: 'https://voyageatl.com/interview/exploring-life-business-with-charles-shima-of-tourifique/' },
  { img: '/images/travel-trends-podcast.png', outlet: 'Travel Trends Podcast', title: 'Travel Trends Podcast S3E17', href: 'https://www.traveltrendspodcast.com/episodes/an-immigrant-who-built-an-afrocentric-platform-with-charles-shima-chief-storyteller-tourifique' },
  { img: 'https://ik.imgkit.net/3vlqs5axxjf/external/https://ckbox.cloud/Nvtt0hWlKPm5OQkhAlsd/assets/nfRM_gTJjVFK/file?tr=h-65%2Cfo-auto', outlet: 'PhocusWire', dark: true, title: 'Chasing a dream to digitalize immersive travel in Africa', href: 'https://www.phocuswire.com/chasing-dream-digitalize-immersive-travel-in-Africa' },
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
  return <form className="h26-guide-form" onSubmit={submit}><input name="name" placeholder="Name" aria-label="Name" /><input name="email" type="email" required placeholder="Email" aria-label="Email" /><button>Get the free guide</button>{status && <p role="status">{status}</p>}</form>
}
export default function Home2026() {
  const [logos, setLogos] = useState({})
  useEffect(() => {
    if (!hasSupabase || !supabase) return
    supabase.from('ventures').select('*').then(({ data }) => {
      if (!data) return; const m = {}
      data.forEach(v => { const n = (v.name || v.title || '').toLowerCase(); const img = v.image_url || v.logo_url || v.logo || v.image; if (img) m[n] = img })
      setLogos(m)
    })
  }, [])
  const tourifiqueLogo = logos.tourifique
  const zanihezaLogo = '/images/zaniheza-logo-standard-profile.png'
  return (
    <main className="h26">
      <style>{css}</style>
      <section className="h26-hero">
        <div className="h26-wrap h26-hero-grid">
          <div>
            <p className="h26-eyebrow">Architect of the Travelpreneur Economy</p>
            <h1>Championing the Travelpreneur Economy.</h1>
            <p className="h26-sub">I believe the future of travel is Travel Commerce.</p>
            <p className="h26-line">I'm championing a new economic opportunity at the intersection of travel, content, entrepreneurship and technology.</p>
            <p className="h26-bio">Charles Shima is a speaker and builder working with tourism boards, travel conferences and podcasts first, and then with aspiring Travelpreneurs who want to build in travel. His work brings speaking first, with coaching as a secondary path for people ready to act.</p>
            <div className="h26-ctas"><a className="h26-btn" href="/speaking">Invite Charles to speak</a><a className="h26-btn ghost" href="/coaching">Coaching and free guide</a></div>
            <div className="h26-topics"><span>Travelpreneur Economy</span><span>Travel Commerce</span><span>AI in travel</span></div>
          </div>
          <figure className="h26-portrait"><img src="/images/Charles_Shima_Feature_25_g65b.jpg" alt="Portrait of Charles Shima" /></figure>
        </div>
      </section>
      <section className="h26-section cream"><div className="h26-wrap">
        <p className="h26-eyebrow dark">Stages and features</p><h2>On stages shaping travel's next chapter</h2>
        <section className="clean-section clean-wrap" aria-label="Two ways to work with Charles"><h2>Two ways to work with Charles</h2><div className="clean-grid"><article className="clean-card"><h3>Speaking</h3><p>For tourism boards, conferences and podcasts: the Travelpreneur Economy, Travel Commerce and AI in travel.</p><p><a className="clean-cta" href="/speaking">Explore speaking</a></p></article><article className="clean-card"><h3>Coaching</h3><p>For aspiring Travelpreneurs building a travel business with a clear offer and a route to revenue.</p><p><a className="clean-cta clean-cta--light" href="/coaching">Explore coaching</a></p></article></div><div className="clean-proof" aria-label="Proof"><span>Destination Colombia Roadshow</span><span>Black Innovation Zone</span><span>Black Travel Expo</span><span>Phocuswright scholarship recipient</span><span>Founder Games</span></div></section><div className="h26-grid stages">{stages.map(s => {
          const card = <><div className="h26-img"><img src={s.img} alt={s.title} loading="lazy" /></div><h3>{s.title}</h3><p>{s.sub}</p></>
          return s.href ? <a key={s.title} className="h26-card" href={s.href} target="_blank" rel="noreferrer">{card}</a> : <article key={s.title} className="h26-card">{card}</article>
        })}</div>
      </div></section>
      <section className="h26-section"><div className="h26-wrap">
        <p className="h26-eyebrow dark">Testimonials</p><h2>What hosts and partners say</h2>
        <div className="h26-grid three">{quotes.map(q => <blockquote key={q.name} className="h26-quote"><p>“{q.text}”</p>{q.full && <details style={{marginTop:10}}><summary style={{cursor:'pointer',fontWeight:700}}>Read more</summary><p style={{marginTop:10}}>“{q.full}”</p></details>}<footer style={{display:'flex',alignItems:'center',gap:14}}>{q.avatar ? <img style={{width:64,height:64,flex:'0 0 64px',borderRadius:'50%',objectFit:'cover',objectPosition:'center 20%',border:'3px solid #f2b705',background:'#efe7dc'}} src={q.avatar} alt={q.name} loading="lazy" /> : <span aria-hidden="true" style={{width:64,height:64,flex:'0 0 64px',borderRadius:'50%',display:'grid',placeItems:'center',border:'3px solid #f2b705',background:'#efe7dc',color:'#3b2a63',fontWeight:800}}>{q.initials}</span>}<span style={{display:'block',textAlign:'left'}}><strong style={{display:'block'}}>{q.name}</strong><span style={{display:'block'}}>{q.role}</span></span></footer></blockquote>)}</div>
      </div></section>
      <section className="h26-section purple"><div className="h26-wrap">
        <p className="h26-eyebrow">Featured in</p><h2>Conversations and coverage</h2>
        <div className="h26-grid three">{features.map(f => <a key={f.href} className="h26-card light" href={f.href} target="_blank" rel="noreferrer"><div className={f.dark ? 'h26-img dark' : 'h26-img'}><img src={f.img} alt={f.outlet} loading="lazy" /></div><p className="h26-outlet">{f.outlet}</p><h3>{f.title}</h3><span>Read or listen →</span></a>)}</div><div className="h26-listen"><h3>Listen: Travel Trends Podcast S3E17, Charles Shima</h3><p>An Immigrant who Built an Afrocentric Platform — the full interview with Dan Christian (1 hr 17 min).</p><iframe title="Listen: Travel Trends Podcast S3E17, Charles Shima" src="https://embed.podcasts.apple.com/ca/podcast/an-immigrant-who-built-an-afrocentric-platform/id1689330635?i=1000653279455" height="175" loading="lazy" allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write" sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"></iframe><p><a href="https://www.traveltrendspodcast.com/episodes/an-immigrant-who-built-an-afrocentric-platform-with-charles-shima-chief-storyteller-tourifique" target="_blank" rel="noreferrer">Open the official Travel Trends episode</a></p></div>
      </div></section>
      <section className="h26-section cream"><div className="h26-wrap">
        <p className="h26-eyebrow dark">Ventures</p><h2>Building the ecosystem</h2>
        <div className="h26-grid two">
          <article className="h26-venture">{tourifiqueLogo ? <img className="h26-logo" src={tourifiqueLogo} alt="Tourifique" /> : <div className="h26-logo-fallback"><img src="/images/Mascot.svg" alt="Tourifique bird" /><strong>Tourifique</strong></div>}<p>Travel Commerce for people who create, share and book travel.</p><div className="h26-strip"><span>🎬 Reel</span><span>🛍 Store</span><span>✈ Book</span><span>💛 Earn</span></div></article>
          <article className="h26-venture">{zanihezaLogo ? <img className="h26-logo" src={zanihezaLogo} alt="ZaNiheza" /> : <div className="h26-logo-fallback"><strong>ZaNiheza</strong></div>}<p>Community for people who want to connect around travel and culture.</p><div className="h26-strip"><span>👥 People</span><span>🔗 Link Up</span><span>💬 Chat</span><span>🌍 Hang out</span></div></article>
        </div>
      </div></section>
      <section className="h26-section" id="speaking"><div className="h26-wrap h26-grid two align">
        <div><p className="h26-eyebrow dark">Speaking</p><h2>Invite Charles to speak</h2><p>For tourism boards, travel conferences and podcasts. Topics include the Travelpreneur Economy, Travel Commerce, and AI in travel.</p></div>
        <p><a className="clean-cta" href="/speaking#invite">Invite Charles to speak</a></p>
      </div></section>
      <section className="h26-section cream" id="coaching"><div className="h26-wrap h26-grid two align">
        <div><p className="h26-eyebrow dark">Coaching</p><h2>For aspiring Travelpreneurs</h2><p>Coaching is secondary to speaking and is for people building, or ready to build, in travel.</p></div>
        <p><a className="clean-cta" href="/coaching#request">Request coaching</a></p>
      </div></section>
      <section className="h26-section purple" id="guide"><div className="h26-wrap">
        <p className="h26-eyebrow">Free guide</p><h2>Free Guide for Aspiring Travelpreneurs</h2><p>Start with the guide, then reach out when you are ready to build.</p><GuideForm />
      </div></section>
    </main>)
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
.h26-grid{display:grid;gap:22px}.h26-grid.stages{grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}.h26-grid.three{grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}.h26-grid.two{grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}.h26-grid.align{align-items:start}
.h26-card{background:#fff;border-radius:20px;padding:18px;text-decoration:none;color:#2b1a3d;}.h26-card.light,.h26-card.light h3{color:#2b1a3d}.h26-card.light p{color:#444}.h26-listen{margin-top:28px;background:#fff;color:#2b1a3d;border-radius:20px;padding:24px;box-shadow:0 10px 30px rgba(0,0,0,.18)}.h26-listen h3{color:#2b1a3d;margin:0 0 8px;font-size:1.4rem;line-height:1.3}.h26-listen p{color:#444;line-height:1.6}.h26-listen iframe{width:100%;max-width:100%;border:0;border-radius:12px;display:block}.h26-listen a{color:#6b3fa0;font-weight:700}.h26-card-orig{box-shadow:0 10px 30px rgba(75,46,99,.12);min-width:0}
.h26-card h3{line-height:1.3}.h26-img{background:#fff;border-radius:14px;min-height:150px;display:flex;align-items:center;justify-content:center;overflow:hidden}
.h26-img img{max-width:100%;max-height:210px;width:auto;height:auto;object-fit:contain;display:block}
.h26-quote{background:#fff8ec;border-left:6px solid #f2b33d;border-radius:16px;padding:26px;margin:0;line-height:1.65}
.h26-quote footer{display:flex;flex-direction:column;margin-top:18px}.h26-quote span{color:#666}
.h26-img.dark{background:#232323;padding:18px;box-sizing:border-box}.h26-img.dark img{max-width:86%}.h26-outlet{font-weight:800;color:#6b3fa0;text-transform:uppercase;letter-spacing:.08em;font-size:.8rem}
.h26-venture{background:#fff;border-radius:22px;padding:28px;box-shadow:0 10px 30px rgba(75,46,99,.12);min-width:0}
.h26-logo{max-width:240px;max-height:90px;width:auto;height:auto;object-fit:contain}
.h26-logo-fallback{display:flex;align-items:center;gap:14px;font-size:2rem;color:#4b2e63}.h26-logo-fallback img{width:64px;height:64px;object-fit:contain}
.h26-strip{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}.h26-strip span{background:#f3ead8;padding:9px 13px;border-radius:999px;font-weight:700}
.h26-form{display:grid;gap:16px;background:#fff;padding:28px;border-radius:22px;box-shadow:0 12px 34px rgba(75,46,99,.14)}
.h26-form label{display:grid;gap:7px;font-weight:700}
.h26-form input,.h26-form select,.h26-form textarea,.h26-guide-form input{width:100%;box-sizing:border-box;padding:13px 14px;border:1px solid #cfc4d8;border-radius:12px;font:inherit;background:#fff;color:#2b2b2b}
.h26-form button,.h26-guide-form button{background:#4b2e63;color:#fff8ec;border:0;padding:15px 22px;border-radius:999px;font-weight:800;cursor:pointer;font:inherit}
.h26-check{display:flex!important;grid-template-columns:auto 1fr;align-items:start;font-weight:500!important;line-height:1.45}.h26-check input{width:auto;margin-top:4px}
.h26-guide-form{display:flex;flex-wrap:wrap;gap:12px;max-width:760px}.h26-guide-form input{flex:1 1 220px}.h26-guide-form button{background:#f2b33d;color:#2b1a3d}
@media(max-width:820px){.h26-hero{padding:44px 0}.h26-hero-grid{grid-template-columns:1fr;gap:30px}.h26-section{padding:52px 0}.h26-wrap{padding:0 18px}.h26-form{padding:20px}}
`

import { Link } from 'react-router-dom'
import { useState } from 'react'
import Seo from '../components/Seo'
import Faq from '../components/Faq'
import { useContent } from '../lib/content';import { BookingForm, GuideForm, quotes } from './Home2026'
import Pictogram from '../components/Pictogram'

import { mergeTestimonialAvatars } from '../lib/testimonials'
import {
  AboutBlock,
  ConnectBand,
  HeroPromise,
  Newsletter,
  Offers,
  PageHero,
  Paths,
  PressList,
  Proof,
  SpeakingStrip,
  SpeakingTopics,
  Steps,
  Ticker,
  VenturesBlock,
} from '../components/Sections'

// Order follows one promise first, then a door for each visitor, then the proof.
export function Home() {
  return (
    <>
      <Seo type="profile" />
      <HeroPromise />
      <Ticker />
      <Paths />
      <Offers />
      <Steps />
      <Proof />
      <SpeakingStrip />
      <VenturesBlock />
      <Newsletter />
      <PressList limitPosts={3} />
      <Faq />
      <ConnectBand />
    </>
  )
}

export function About() {
  const { settings } = useContent()
  return (
    <>
      <Seo
        title="Who is Charles Shima"
        description="Born in Kinshasa, raised in Rwanda, orphaned at 13, in Canada at 19 with no money. Charles Shima is now the Architect of the Travelpreneur™ Economy and founder of Tourifique and ZaNiheza."
        image={settings.aboutImage}
        type="profile"
      />
      <PageHero title="Who is Shima" intro={settings.proofLine} />
      <AboutBlock /><section className="clean-section clean-wrap"><h2>The ventures behind the story</h2><p>Tourifique and ZaNiheza are where the Travelpreneur Economy is being built in practice.</p><p><Link className="clean-cta clean-cta--light" to="/ventures">Explore the ventures</Link></p></section>
      <ConnectBand />
    </>
  )
}

export function Contribute() {
  return (
    <>
      <Seo
        title="Coaching for aspiring Travelpreneurs"
        description="Build with Tourifique, storytelling and content, AI for Travelpreneurs, speaking, and coaching and mentorship: five ways Charles Shima helps travel creators earn beyond brand deals."
      />
      <PageHero title="How I help" intro="Five ways to turn what you know about travel into income, beyond brand deals." tone="lilac" />
      <Paths />
      <Offers showHead={false} />
      <Steps />
      <Newsletter />
      <ConnectBand />
    </>
  )
}

export function Speaking() {
  return (
    <>
      <Seo
        title="Book Charles Shima as a speaker"
        description="Keynotes, panels and workshops on the Travelpreneur™ Economy, Travel Commerce and Travel Commerce, and AI in travel. Web Summit Vancouver, Black Travel Expo, Phocuswright."
      />
      <PageHero
        title="Speaking"
        intro="Keynotes, panels and workshops on the Travelpreneur™ Economy, Travel Commerce, and AI in travel."
        tone="marigold"
      />
      <SpeakingTopics />      <SpeakingExtras />
      <SpeakingStrip pageMode />
      <ConnectBand />
    </>
  )
}

export function Ventures() {
  return (
    <>
      <Seo
        title="Ventures: Tourifique and ZaNiheza"
        description="Tourifique is software helping Travelpreneurs and Experience Providers build, grow and scale online travel businesses with reels. ZaNiheza is a social planning app for real-life hangouts. Life happens together."
      />
      <PageHero title="What I'm building" intro="The companies behind the advice." tone="emerald" />
      <VenturesBlock showHead={false} /><ConnectBand />
    </>
  )
}

export function Perspectives() {
  return (
    <>
      <Seo title="Perspectives" description="Interviews, press features and articles by and about Charles Shima, founder of Tourifique." />
      <PageHero title="Perspectives" intro="Interviews, features and things I've written." />
      <section className="clean-section clean-wrap"><ShopifyCard /><h2>Press and interviews</h2><p>Features, podcasts and conversations, including PhocusWire and Travel Trends. Use the listen links on each feature.</p><p><Link className="clean-cta clean-cta--light" to="/blog">Read the writing</Link></p></section><PressList showHead={false} />
      <Newsletter />
    </>
  )
}

export function NotFound() {
  return (
    <>
      <Seo title="Page not found" noindex />
      <PageHero title="This page doesn't exist" intro="The link may be old or mistyped." />
      <div className="wrap narrow section--tight">
        <Link className="btn btn--primary" to="/">
          Go to the home page
        </Link>
      </div>
    </>
  )
}

const STAGES = [
  ['Destination Colombia Roadshow', 'Keynote and panel conversations on travel commerce and destination storytelling.'],
  ['Black Innovation Zone', 'Innovation, ownership and building travel businesses that last.'],
  ['Black Travel Expo', 'The Travelpreneur Economy and the next generation of travel founders.'],
  ['Phocuswright', 'Scholarship recipient. Travel technology, distribution and where commerce is heading.'],
  ['Founder Games', 'Founder lessons from building Tourifique and ZaNiheza in public.'],
]
export function SpeakingExtras() { const [openT,setOpenT]=useState(null)
  const { testimonials: cmsTestimonials = [] } = useContent()
  const displayedQuotes = mergeTestimonialAvatars(quotes, cmsTestimonials)
  return (
    <>
      <section className="clean-section clean-wrap">
        <h2>Speaking topics</h2>
        <div className="clean-grid">
          <article className="clean-card"><Pictogram kind="topic" /><h3>The Travelpreneur Economy</h3><p>How independent travel founders, guides and storytellers are becoming a real economic force, and what destinations should do about it.</p></article>
          <article className="clean-card"><Pictogram kind="topic" /><h3>Travel Commerce</h3><p>How travel is discovered, booked and sold now: offers, distribution, trust and the economics behind the trip.</p></article>
          <article className="clean-card"><Pictogram kind="topic" /><h3>AI in travel</h3><p>A grounded look at AI for destinations and Travelpreneurs, beyond the hype.</p></article>
        </div>
        <h2>Who it is for</h2>
        <div className="clean-grid">
          <article className="clean-card"><Pictogram kind="speaking" /><h3>Tourism boards and destinations</h3><p>Keynotes and workshops on working with Travelpreneurs and turning attention into bookings.</p></article>
          <article className="clean-card"><Pictogram kind="speaking" /><h3>Conferences and summits</h3><p>Keynotes, panels and fireside conversations for travel, creator economy and innovation audiences.</p></article>
          <article className="clean-card"><Pictogram kind="speaking" /><h3>Podcasts and media</h3><p>Interviews on the Travelpreneur Economy, building Tourifique and ZaNiheza, and AI in travel.</p></article>
        </div>
        <h2>Formats</h2>
        <div className="clean-grid">
          {['Keynote', 'Panel', 'Fireside chat', 'Workshop', 'Podcast interview', 'Virtual session'].map((format) => (
            <article className="clean-card speaking-format" key={format}><Pictogram kind="format" /><h3>{format}</h3></article>
          ))}
        </div>
        <p>Every talk is tailored to the audience and the outcome you need.</p>
        <h2>Selected stages</h2>
        <div className="clean-grid">
          {STAGES.map(([name, note]) => (
            <article className="clean-card" key={name}><Pictogram kind="stage" /><h3>{name}</h3><p>{note}</p>{name === 'Phocuswright' && <p><a href="https://www.phocuswright.com" target="_blank" rel="noreferrer">Phocuswright scholarship recipient</a></p>}</article>
          ))}
        </div>
        <h2>What organizers say</h2>
        <div className="testimonial-circles">
          {displayedQuotes.map((t) => (
            <figure className="testimonial-circle" key={t.name}>
              <TestimonialAvatar testimonial={t} />
              <blockquote>{t.text}</blockquote>
              <button type="button" className="rx-readmore" onClick={()=>setOpenT(t)}>Read more</button>{openT&&openT.name===t.name&&createPortal(<div className="rx-overlay open" onClick={()=>setOpenT(null)}><div className="rx-sheet" role="dialog" aria-modal="true" onClick={e=>e.stopPropagation()}><button type="button" className="rx-close" aria-label="Close" onClick={()=>setOpenT(null)}>×</button><h3>{t.name}</h3><blockquote>{t.text}</blockquote><div className="rx-tfoot"><QuoteAvatar quote={t}/><span><strong>{t.name}</strong><small>{t.role}</small></span></div></div></div>,document.body)}<figcaption className="rx-tfoot"><strong>{t.name}</strong><span>{t.role}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="clean-section clean-wrap" id="invite">
        <h2>Invite Charles to speak</h2>
        <p>Tell us about the event, audience and date. Prefer email? <a href="mailto:hello@shimacharles.ca">hello@shimacharles.ca</a></p>
        <BookingForm kind="speaking" />
        <p className="form-privacy">We use your details only to reply to this enquiry. See the <Link to="/privacy">privacy page</Link>.</p>
      </section>
    </>
  )
}

function TestimonialAvatar({ testimonial }) {
  const [imageFailed, setImageFailed] = useState(false)
  if (testimonial.avatar && !imageFailed) {
    return <span className="testimonial-circle__avatar"><img src={testimonial.avatar} alt="" loading="lazy" onError={() => setImageFailed(true)} /></span>
  }
  return <span className="testimonial-circle__avatar" aria-hidden="true">{testimonial.initials || testimonial.name.split(' ').map((part) => part[0]).join('')}</span>
}

export function Coaching() {
  return (
    <>
      <Seo title="Coaching for aspiring Travelpreneurs" description="Coaching for aspiring Travelpreneurs: start with the free guide, then build a clear travel offer and a route to revenue with Charles Shima." />
      <PageHero title="Coaching for aspiring Travelpreneurs" intro="You love travel and you have knowledge people will pay for. Coaching helps you turn that into a clear offer, an audience and a business." />
      <section className="clean-section clean-wrap" id="guide">
        <h2>Step 1: get the free guide</h2>
        <p>Start here. The Travelpreneur guide walks through the first decisions: your niche, your offer and your first route to revenue.</p>
        <GuideForm />
        <p className="form-privacy">We use your email only to send the guide and related notes. See the <Link to="/privacy">privacy page</Link>.</p>
      </section>
      <Paths />
      <Offers showHead={false} />
      <Steps />
      <section className="clean-section clean-wrap" id="request">
        <h2>Request coaching</h2>
        <p>Tell Charles where you are and what you want to build. Prefer email? <a href="mailto:hello@shimacharles.ca">hello@shimacharles.ca</a></p>
        <BookingForm kind="coaching" />
        <p className="form-privacy">We use your details only to reply to this enquiry. See the <Link to="/privacy">privacy page</Link>.</p>
      </section>
      <Newsletter />
      <ConnectBand />
    </>
  )
}
export function Privacy() {
  return (
    <>
      <Seo title="Privacy" description="How shimacharles.ca handles form enquiries, guide sign-ups and email. Contact hello@shimacharles.ca." />
      <PageHero title="Privacy" intro="Plain language, no surprises." />
      <section className="clean-section clean-wrap">
        <h2>What we collect</h2>
        <p>When you send a speaking or coaching enquiry, or request the free guide, we collect the details you enter, such as your name, email and message. That information is stored with our form and email providers so Charles can reply.</p>
        <h2>How it is used</h2>
        <p>Enquiry details are used only to respond to you. Guide sign-ups receive the guide and occasional related notes; you can unsubscribe at any time. We do not sell personal information.</p>
        <h2>Analytics and cookies</h2>
        <p>The site may use privacy-respecting analytics to understand which pages are useful. Admin pages are private and are not indexed.</p>
        <h2>Your choices</h2>
        <p>To ask what we hold, correct it or delete it, email <a href="mailto:hello@shimacharles.ca">hello@shimacharles.ca</a>.</p>
      </section>
      <ConnectBand />
    </>
  )
}
export function BlogIndex() {
  return (
    <>
      <Seo title="Writing" description="Writing by Charles Shima on the Travelpreneur Economy, travel commerce and AI in travel." />
      <PageHero title="Writing" intro="Perspectives on the Travelpreneur Economy, travel commerce and building in travel." />
      <section className="clean-section clean-wrap"><ShopifyCard /></section><PressList />
      <section className="clean-section clean-wrap"><p><Link className="clean-cta clean-cta--light" to="/perspectives">Back to Perspectives</Link></p></section>
      <Newsletter />
      <ConnectBand />
    </>
  )
}
import Testimonials from '../components/Testimonials'
import {createPortal} from 'react-dom'
import ShopifyCard from '../components/ShopifyCard'

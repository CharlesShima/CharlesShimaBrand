import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Seo from '../components/Seo'
import Markdown from '../components/Markdown'
import { Newsletter } from '../components/Sections'
import Diamond from '../components/Diamond'
import { VideoList } from '../components/VideoEmbed'
import { supabase } from '../lib/supabase'
import { NotFound } from './Pages'

const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://shimacharles.ca').replace(/\/$/, '')

const readingMinutes = (md) => Math.max(1, Math.round((md || '').split(/\s+/).filter(Boolean).length / 225))

export default function Post() {
  const { slug } = useParams()
  const [post, setPost] = useState(undefined) // undefined = loading, null = not found

  useEffect(() => {
    let alive = true
    if (!supabase) {
      setPost(null)
      return
    }
    supabase
      .from('posts')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle()
      .then(({ data }) => {
        if (alive) setPost(data || null)
      })
    return () => {
      alive = false
    }
  }, [slug])

  if (post === undefined) return <div className="wrap narrow section" aria-busy="true" />
  const staticPost = staticPosts.find((p) => p.slug === slug); const shownPost = staticPost ? {...staticPost,body:staticPost.content,cover_url:staticPost.cover_image_url} : post; if (shownPost === null) return <NotFound />

  const url = `${SITE_URL}/blog/${shownPost.slug}`
  const faq = shownPost.faq_enabled && Array.isArray(shownPost.faq) ? shownPost.faq.filter((f) => f.q?.trim() && f.a?.trim()) : []
  const videos = Array.isArray(shownPost.videos) ? shownPost.videos : []
  const videosTop = shownPost.video_position === 'top'
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Perspectives', item: `${SITE_URL}/perspectives` },
        { '@type': 'ListItem', position: 3, name: shownPost.title, item: url },
      ],
    },
  ]
  if (faq.length)
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q.trim(), acceptedAnswer: { '@type': 'Answer', text: f.a.trim() } })),
    })
  const date = new Date(shownPost.published_at)
  const share = [
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`],
    ['X', `https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(shownPost.title)}`],
    ['WhatsApp', `https://wa.me/?text=${encodeURIComponent(`${shownPost.title} ${url}`)}`],
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`],
  ]

  return (
    <>
      <article className="post">
        <Seo
          title={shownPost.seo_title || shownPost.title}
          description={shownPost.seo_description || shownPost.excerpt}
          image={shownPost.cover_url}
          imageAlt={shownPost.cover_alt || shownPost.title}
          type="article"
          article={{ publishedTime: shownPost.published_at, modifiedTime: shownPost.updated_at || shownPost.published_at }}
          jsonLd={schemas}
        />
        <header className="wrap narrow post__head">
          <Link to="/perspectives" className="text-link">
            All perspectives
          </Link>
          <h1 className="display display--post">{shownPost.title}</h1>
          {shownPost.excerpt && <p className="post__dek">{shownPost.excerpt}</p>}
          <p className="post__byline">
            <span>
              By <Link to="/about">Charles Shima</Link>, Architect of the Travelpreneur™ Economy
            </span>
            <span>
              <time dateTime={shownPost.published_at}>
                {date.toLocaleDateString('en-CA', { day: 'numeric', month: 'long', year: 'numeric' })}
              </time>
              , {readingMinutes(shownPost.body)} min read
            </span>
          </p>
        </header>
        {shownPost.cover_url && (
          <div className="wrap post__cover">
            <img src={shownPost.cover_url} alt={shownPost.cover_alt || shownPost.title} />
          </div>
        )}
        {videosTop && (
          <div className="wrap narrow">
            <VideoList videos={videos} />
          </div>
        )}
        <div className="wrap narrow">
          <Markdown text={shownPost.body} />
          {!videosTop && <VideoList videos={videos} />}
          {faq.length > 0 && (
            <section className="post-faq" aria-labelledby="post-faq-title">
              <h2 id="post-faq-title">
                <Diamond /> Frequently asked questions
              </h2>
              {faq.map((f, i) => (
                <details key={i} className="faq-item" open={i === 0}>
                  <summary>
                    <h3>{f.q}</h3>
                    <span className="faq-item__icon" aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </section>
          )}
          <div className="post__share">
            <span>Share this article</span>
            {share.map(([name, href]) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer">
                {name}
              </a>
            ))}
          </div>
        </div>
      </article>
      <Newsletter />
    </>
  )
}
import { staticPosts } from '../components/StaticPosts.jsx'

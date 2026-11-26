import { useState } from 'react'
import { parseVideo } from '../lib/video'

// Checks a blog post against what Google and AI answer engines (ChatGPT, Perplexity,
// Google AI Overviews) look for, while you write. Each check explains how to fix it.

const wordCount = (s) => (s || '').replace(/[#>*_`[\]()]/g, ' ').split(/\s+/).filter(Boolean).length
const firstBlock = (md) => (md || '').trim().split(/\n\s*\n/)[0] || ''

function runChecks(r) {
  const body = r.body || ''
  const searchTitle = (r.seo_title || r.title || '').trim()
  const desc = (r.seo_description || r.excerpt || '').trim()
  const h2s = [...body.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim())
  const questionH2s = h2s.filter((h) => h.endsWith('?'))
  const first = firstBlock(body)
  const faq = r.faq_enabled && Array.isArray(r.faq) ? r.faq.filter((f) => f.q?.trim() && f.a?.trim()) : []
  const badFaq = faq.filter((f) => wordCount(f.a) < 20 || wordCount(f.a) > 100)
  const videos = Array.isArray(r.videos) ? r.videos.filter((v) => v.url?.trim()) : []
  const badVideos = videos.filter((v) => !parseVideo(v.url).ok)
  const internal = /\]\(\/(?!\/)/.test(body) || /\]\(https?:\/\/(www\.)?shimacharles\.ca/.test(body)
  const words = wordCount(body)

  return [
    {
      ok: searchTitle.length >= 20 && searchTitle.length <= 60,
      label: 'Search title is 20–60 characters',
      tip: `Now ${searchTitle.length}. Google cuts titles after about 60 characters. Fill in "Search title" if the main title is longer.`,
    },
    {
      ok: desc.length >= 110 && desc.length <= 160,
      label: 'Search description is 110–160 characters',
      tip: `Now ${desc.length}. Say who it's for and what they'll learn, with your main keyword. Uses the summary if left empty.`,
    },
    {
      ok: Boolean(r.excerpt?.trim()) && r.excerpt.trim().length <= 220,
      label: 'Short summary is filled in (1–2 sentences)',
      tip: 'Appears under the title, on the Perspectives page and in shares.',
    },
    {
      ok: Boolean(r.cover_url),
      label: 'Cover image is set',
      tip: 'This is the image LinkedIn, WhatsApp and Facebook show. Best at 1200 × 630.',
    },
    {
      ok: first.startsWith('>') || (wordCount(first) >= 25 && wordCount(first) <= 70),
      label: 'Opens with a direct answer',
      tip: 'Start with 2–3 sentences that state your main point, e.g. "> **In short:** …". AI tools quote the clearest answer on the page.',
    },
    {
      ok: h2s.length >= 3,
      label: 'At least 3 section headings (##)',
      tip: `Now ${h2s.length}. Headings help readers scan and help search engines understand each part.`,
    },
    {
      ok: h2s.length > 0 && questionH2s.length >= Math.ceil(h2s.length / 3),
      label: 'Some headings are questions people search',
      tip: `Now ${questionH2s.length} of ${h2s.length}. e.g. "What is a Travelpreneur™?" instead of "Travelpreneurs".`,
    },
    {
      ok: words >= 600,
      label: 'Article is at least 600 words',
      tip: `Now ${words}. Longer, complete answers are cited more often.`,
    },
    {
      ok: internal,
      label: 'Links to another page on your site',
      tip: 'e.g. [get the free guide](/#guide), [How I help](/contribute) or [Speaking](/speaking).',
    },
    {
      ok: /travelpreneur/i.test(body + r.title),
      label: 'Mentions Travelpreneur™',
      tip: 'Repeating your key idea in every post builds your name around it.',
    },
    {
      ok: faq.length >= 3 && badFaq.length === 0,
      label: 'FAQ has 3 or more full answers',
      tip: !r.faq_enabled
        ? 'Tick "Add an FAQ" below the article and add 3–5 questions.'
        : `${faq.length} complete. Each answer should be 20–100 words.`,
    },
    {
      ok: (r.slug || '').length > 0 && (r.slug || '').length <= 75 && !/\d{4}/.test(r.slug || ''),
      label: 'Web address is short, with no dates',
      tip: 'Change it only before publishing: changing it later breaks links people have shared.',
    },
    ...(videos.length
      ? [{ ok: badVideos.length === 0, label: 'All video links work', tip: 'Fix the videos marked in orange below.' }]
      : []),
  ]
}

function buildPrompt(r) {
  const faq = r.faq_enabled && Array.isArray(r.faq) ? r.faq.filter((f) => f.q || f.a) : []
  return `You are an editor helping me optimize a blog post for Google and for AI answer engines (ChatGPT, Perplexity, Google AI Overviews).

About me: Charles Shima, Architect of the Travelpreneur™ Economy, founder of Tourifique™ (tourifique.com) and ZaNiheza (zaniheza.com), global speaker. My site: shimacharles.ca. My audience: travel creators and Travelpreneurs™ who want to earn from what they know, from brand deals and beyond.

Rules: keep my voice and my facts. Don't invent numbers, results, quotes or events. Spelling: Travelpreneur™, Tourifique™, ZaNiheza.

Please give me, ready to paste:
1. Search title (max 60 characters)
2. Search description (110–160 characters)
3. Short summary (1–2 sentences)
4. An "In short" opening of 2–3 sentences that answers the post's main question
5. Better section headings, phrased as questions people search, where it fits
6. 3–5 FAQ questions with answers of 25–90 words each
7. Two or three internal links to add (to /about, /contribute, /speaking, /ventures or /#guide) and where

--- POST ---
Title: ${r.title || ''}
Current search title: ${r.seo_title || ''}
Current search description: ${r.seo_description || ''}
Current summary: ${r.excerpt || ''}

Article:
${r.body || ''}
${faq.length ? `\nCurrent FAQ:\n${faq.map((f, i) => `${i + 1}. Q: ${f.q}\n   A: ${f.a}`).join('\n')}` : ''}`
}

export default function AioChecklist({ record }) {
  const [copied, setCopied] = useState(false)
  const checks = runChecks(record)
  const passed = checks.filter((c) => c.ok).length
  const pct = Math.round((passed / checks.length) * 100)

  async function copyPrompt() {
    const text = buildPrompt(record)
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <aside className="a-aio" aria-label="SEO and AI search checklist">
      <div className="a-aio__head">
        <div>
          <strong>SEO & AI checklist</strong>
          <small>
            {passed} of {checks.length} done
          </small>
        </div>
        <span className={`a-aio__score a-aio__score--${pct >= 85 ? 'good' : pct >= 60 ? 'ok' : 'low'}`}>{pct}%</span>
      </div>
      <ul className="a-aio__list">
        {checks.map((c) => (
          <li key={c.label} className={c.ok ? 'is-ok' : 'is-todo'}>
            <span className="a-aio__mark" aria-hidden="true">
              {c.ok ? '✓' : '•'}
            </span>
            <span>
              {c.label}
              {!c.ok && <small>{c.tip}</small>}
            </span>
          </li>
        ))}
      </ul>
      <button type="button" className="a-btn a-aio__copy" onClick={copyPrompt}>
        {copied ? 'Copied. Paste it into Claude or ChatGPT' : 'Copy AI review prompt'}
      </button>
      <small className="a-muted">Copies this post with instructions, for a full rewrite suggestion from any AI assistant.</small>
    </aside>
  )
}

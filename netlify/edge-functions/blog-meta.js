// Netlify Edge Function: runs on every /blog/... request, before the page is sent.
//
// Social apps (LinkedIn, Facebook, WhatsApp, X) and many AI crawlers (ChatGPT,
// Perplexity, Claude) read the raw HTML and don't run JavaScript. Without this,
// they'd see the home page's title and image on every blog link. This writes the
// post's own title, description, cover image, structured data and article text
// into the HTML. The React app then loads on top as usual.
//
// Uses the same VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY variables as the site.

const SITE = 'https://shimacharles.ca'
const NAME = 'Charles Shima';const STATIC_POSTS={'from-ecommerce-to-social-commerce-travel-commerce-revolution':{slug:'from-ecommerce-to-social-commerce-travel-commerce-revolution',title:'From E-commerce to Social Commerce: Why Travel Needs Its Own Commerce Revolution',excerpt:'The next evolution of digital commerce is emerging at the intersection of short-form video, content creation, and travel experiences.',seo_title:'From E-commerce to Social Commerce: Why Travel Needs Its Own Commerce Revolution | Charles Shima',seo_description:'The next evolution of digital commerce is emerging at the intersection of short-form video, content creation, and travel experiences.',cover_url:'/images/from-ecommerce-to-social-commerce-travel-commerce-revolution/travel-commerce-article-poster-classy.jpg',published_at:'2026-12-29',body:'The next evolution of digital commerce is emerging at the intersection of short-form video, content creation, and travel experiences.'},'what-shopify-taught-me-about-the-future-of-travel-entrepreneurship':{slug:'what-shopify-taught-me-about-the-future-of-travel-entrepreneurship',title:'What Shopify Taught Me About the Future of Travel Entrepreneurship',excerpt:"Two weeks inside Shopify's Commerce Intern program in Toronto changed how I think about travel.",seo_title:'What Shopify Taught Me About Travel Entrepreneurship | Charles Shima',seo_description:"Two weeks inside Shopify's Commerce Intern program in Toronto changed how I think about travel. Here's what commerce platforms taught me — and why travel needs its own.",cover_url:'/images/what-shopify-taught-me-about-the-future-of-travel-entrepreneurship/shopify-article-poster-classy-people.jpg',published_at:'2026-01-15',body:"Two weeks inside Shopify's Commerce Intern program in Toronto changed how I think about travel."}}
const DEFAULT_IMAGE = `${SITE}/images/og-image.jpg`

export default async (request, context) => {
  const response = await context.next()
  try {
    const slug = decodeURIComponent(new URL(request.url).pathname.replace(/^\/blog\//, '').replace(/\/+$/, ''))
    if (!slug || slug.includes('/')) return response
    if (!(response.headers.get('content-type') || '').includes('text/html')) return response

    const post = STATIC_POSTS[slug] || await fetchPost(slug)
    if (!post) return response

    const html = render(await response.text(), post)
    const headers = new Headers(response.headers)
    headers.delete('content-length')
    headers.set('content-type', 'text/html; charset=utf-8')
    return new Response(html, { status: 200, headers })
  } catch {
    return response // never break the page because of this function
  }
}

export const config = { path: '/blog/*' }

async function fetchPost(slug) {
  const base = Netlify.env.get('VITE_SUPABASE_URL')
  const key = Netlify.env.get('VITE_SUPABASE_ANON_KEY')
  if (!base || !key) return null
  // select=* so this keeps working whether or not the newer columns exist yet
  const url = `${base.replace(/\/$/, '')}/rest/v1/posts?select=*&slug=eq.${encodeURIComponent(slug)}&published=eq.true&limit=1`
  const res = await fetch(url, { headers: { apikey: key, Accept: 'application/json' } })
  if (!res.ok) return null
  const rows = await res.json()
  return rows[0] || null
}

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const plain = (md) =>
  String(md || '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

export function render(html, post) {
  const url = `${SITE}/blog/${encodeURIComponent(post.slug)}`
  const title = `${post.seo_title || post.title} | ${NAME}`
  const desc = post.seo_description || post.excerpt || plain(post.body).slice(0, 155)
  const image = post.cover_url ? (/^https?:/.test(post.cover_url) ? post.cover_url : SITE + post.cover_url) : DEFAULT_IMAGE
  const published = post.published_at || post.created_at
  const modified = post.updated_at || published
  const faq = post.faq_enabled && Array.isArray(post.faq) ? post.faq.filter((f) => f && f.q && f.a) : []
  const videos = Array.isArray(post.videos) ? post.videos.filter((v) => v && /^https?:\/\//.test(v.url || '')) : []
  const words = plain(post.body).split(' ').filter(Boolean).length

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: post.title,
      description: desc,
      url,
      mainEntityOfPage: url,
      image: [image],
      datePublished: published,
      dateModified: modified,
      wordCount: words,
      inLanguage: 'en',
      author: { '@type': 'Person', '@id': `${SITE}/#person`, name: NAME, url: `${SITE}/about` },
      publisher: { '@type': 'Person', '@id': `${SITE}/#person`, name: NAME, url: `${SITE}/` },
      isPartOf: { '@id': `${SITE}/#website` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Perspectives', item: `${SITE}/perspectives` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ]
  if (faq.length)
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
  const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c')

  // data-rh="true" lets the React app take these tags over instead of duplicating them
  const tags = `
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(desc)}" data-rh="true" />
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" data-rh="true" />
    <link rel="canonical" href="${esc(url)}" data-rh="true" />
    <meta property="og:type" content="article" data-rh="true" />
    <meta property="og:site_name" content="${NAME}" data-rh="true" />
    <meta property="og:title" content="${esc(title)}" data-rh="true" />
    <meta property="og:description" content="${esc(desc)}" data-rh="true" />
    <meta property="og:url" content="${esc(url)}" data-rh="true" />
    <meta property="og:image" content="${esc(image)}" data-rh="true" />
    <meta property="og:image:alt" content="${esc(post.title)}" data-rh="true" />
    <meta property="article:published_time" content="${esc(published)}" data-rh="true" />
    <meta property="article:author" content="${SITE}/about" data-rh="true" />
    <meta name="author" content="${NAME}" />
    <meta name="twitter:card" content="summary_large_image" data-rh="true" />
    <meta name="twitter:title" content="${esc(title)}" data-rh="true" />
    <meta name="twitter:description" content="${esc(desc)}" data-rh="true" />
    <meta name="twitter:image" content="${esc(image)}" data-rh="true" />
    <meta name="twitter:image:alt" content="${esc(post.title)}" data-rh="true" />
    <script type="application/ld+json">${json(schema[0])}</script>
    <script type="application/ld+json">${json(schema[1])}</script>
    ${schema[2] ? `<script type="application/ld+json">${json(schema[2])}</script>` : ''}
    <meta property="article:modified_time" content="${esc(modified)}" data-rh="true" />
`

  let out = html
    // drop the home page's defaults that this post replaces
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/\s*<meta[^>]*data-rh="true"[^>]*>/gi, '')
    .replace(/\s*<link rel="canonical"[^>]*>/gi, '')
    .replace(/\s*<meta name="author"[^>]*>/gi, '')
    .replace('</head>', `${tags}  </head>`)

  // The article itself, readable without JavaScript. React replaces it once it loads.
  const date = published ? new Date(published).toLocaleDateString('en-CA', { day: 'numeric', month: 'long', year: 'numeric' }) : ''
  const article = `<article class="post">
      <header class="wrap narrow post__head">
        <a href="/perspectives" class="text-link">All perspectives</a>
        <h1 class="display display--post">${esc(post.title)}</h1>
        <p>By <a href="/about">${NAME}</a>${date ? ` · <time datetime="${esc(published)}">${esc(date)}</time>` : ''}</p>
      </header>
      ${post.cover_url ? `<div class="wrap post__cover"><img src="${esc(image)}" alt="${esc(post.title)}" /></div>` : ''}
      <div class="wrap narrow"><div class="prose">${markdownToHtml(post.body)}</div>
      ${
        videos.length
          ? `<section class="videos"><h2>Videos</h2><ul>${videos
              .map((v) => `<li><a href="${esc(v.url)}">${esc(v.title || v.url)}</a></li>`)
              .join('')}</ul></section>`
          : ''
      }
      ${
        faq.length
          ? `<section class="post-faq"><h2>Frequently asked questions</h2>${faq
              .map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`)
              .join('')}</section>`
          : ''
      }</div>
    </article>`
  out = out.replace(/<div id="root"><\/div>/, `<div id="root">${article}</div>`)
  return out
}

// Small, safe Markdown converter: headings, lists, quotes, links, images, bold, italic.
// Everything is escaped first, so the post can't inject HTML into the page.
export function markdownToHtml(md) {
  const inline = (s) =>
    esc(s)
      .replace(/!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g, '<img src="$2" alt="$1" loading="lazy" />')
      .replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\)/g, '<a href="$2">$1</a>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')

  const blocks = String(md || '').replace(/\r\n/g, '\n').split(/\n\s*\n/)
  return blocks
    .map((block) => {
      const lines = block.split('\n').filter((l) => l.trim())
      if (!lines.length) return ''
      const h = lines[0].match(/^(#{1,6})\s+(.*)$/)
      if (h && lines.length === 1) {
        const level = Math.max(2, h[1].length) // the post title is the only h1
        return `<h${level}>${inline(h[2])}</h${level}>`
      }
      if (lines.every((l) => /^\s*[-*+]\s+/.test(l)))
        return `<ul>${lines.map((l) => `<li>${inline(l.replace(/^\s*[-*+]\s+/, ''))}</li>`).join('')}</ul>`
      if (lines.every((l) => /^\s*\d+[.)]\s+/.test(l)))
        return `<ol>${lines.map((l) => `<li>${inline(l.replace(/^\s*\d+[.)]\s+/, ''))}</li>`).join('')}</ol>`
      if (lines.every((l) => /^\s*>/.test(l)))
        return `<blockquote><p>${inline(lines.map((l) => l.replace(/^\s*>\s?/, '')).join(' '))}</p></blockquote>`
      if (h) return `<h${Math.max(2, h[1].length)}>${inline(h[2])}</h${Math.max(2, h[1].length)}>` + `<p>${inline(lines.slice(1).join(' '))}</p>`
      return `<p>${inline(lines.join(' '))}</p>`
    })
    .join('\n')
}

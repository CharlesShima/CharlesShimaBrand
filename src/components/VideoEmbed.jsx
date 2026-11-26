import { useState } from 'react'
import { parseVideo } from '../lib/video'

// Shows a thumbnail with a play button; the real player loads only when tapped.
// Keeps the page fast and avoids loading YouTube or TikTok until the reader asks.
export function VideoEmbed({ url, title }) {
  const [playing, setPlaying] = useState(false)
  const v = parseVideo(url)
  if (!v.ok) return null
  const label = title || v.label
  return (
    <figure className={`video video--${v.platform}${v.vertical ? ' video--vertical' : ''}`}>
      <div className="video__frame">
        {playing ? (
          <iframe
            src={v.embed}
            title={label}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button type="button" className="video__poster" onClick={() => setPlaying(true)} aria-label={`Play video: ${label}`}>
            {v.thumb ? <img src={v.thumb} alt="" loading="lazy" /> : <span className="video__brand">TikTok</span>}
            <span className="video__play" aria-hidden="true" />
          </button>
        )}
      </div>
      <figcaption>
        {title && <span>{title}</span>}
        <a href={v.watch} target="_blank" rel="noopener noreferrer">
          Watch on {v.platform === 'youtube' ? 'YouTube' : 'TikTok'}
        </a>
      </figcaption>
    </figure>
  )
}

export function VideoList({ videos }) {
  const list = (videos || []).filter((v) => parseVideo(v.url).ok)
  if (!list.length) return null
  const allVertical = list.every((v) => parseVideo(v.url).vertical)
  return (
    <section className={`videos${allVertical ? ' videos--vertical' : ''}`} aria-label="Videos">
      {list.map((v, i) => (
        <VideoEmbed key={i} url={v.url} title={v.title} />
      ))}
    </section>
  )
}

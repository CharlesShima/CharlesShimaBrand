import { parseVideo } from '../lib/video'

const words = (s) => (s || '').trim().split(/\s+/).filter(Boolean).length

/* ---------- FAQ: a tickbox that opens question-and-answer boxes ---------- */
export function FaqField({ record, setField }) {
  const enabled = Boolean(record.faq_enabled)
  const items = Array.isArray(record.faq) ? record.faq : []
  const update = (next) => setField('faq', next)
  const change = (i, key, val) => update(items.map((it, j) => (j === i ? { ...it, [key]: val } : it)))
  const move = (i, dir) => {
    const j = i + dir
    if (j < 0 || j >= items.length) return
    const next = [...items]
    ;[next[i], next[j]] = [next[j], next[i]]
    update(next)
  }

  return (
    <fieldset className="a-box">
      <legend>Frequently asked questions</legend>
      <label className="a-check">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => {
            setField('faq_enabled', e.target.checked)
            if (e.target.checked && items.length === 0) update([{ q: '', a: '' }, { q: '', a: '' }, { q: '', a: '' }])
          }}
        />
        <span>Add an FAQ to this post</span>
        <small>
          Shown at the end of the article and sent to Google and AI answer engines as structured data. Three to five questions
          work best.
        </small>
      </label>

      {enabled && (
        <>
          <ol className="a-repeat">
            {items.map((it, i) => {
              const n = words(it.a)
              return (
                <li key={i} className="a-repeat__item">
                  <div className="a-repeat__head">
                    <strong>Question {i + 1}</strong>
                    <span className="a-repeat__tools">
                      <button type="button" className="a-icon" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up">
                        ↑
                      </button>
                      <button
                        type="button"
                        className="a-icon"
                        onClick={() => move(i, 1)}
                        disabled={i === items.length - 1}
                        aria-label="Move down"
                      >
                        ↓
                      </button>
                      <button type="button" className="a-icon a-icon--danger" onClick={() => update(items.filter((_, j) => j !== i))}>
                        Remove
                      </button>
                    </span>
                  </div>
                  <div className="a-field">
                    <label htmlFor={`faq-q-${i}`}>Question</label>
                    <input
                      id={`faq-q-${i}`}
                      value={it.q || ''}
                      placeholder="e.g. Is there a Shopify for travel?"
                      onChange={(e) => change(i, 'q', e.target.value)}
                    />
                  </div>
                  <div className="a-field">
                    <label htmlFor={`faq-a-${i}`}>Answer</label>
                    <textarea id={`faq-a-${i}`} rows={4} value={it.a || ''} onChange={(e) => change(i, 'a', e.target.value)} />
                    <small className={n && (n < 25 || n > 90) ? 'a-warn' : ''}>
                      {n} words. Aim for 25 to 90: answer the question in the first sentence, then add one detail.
                    </small>
                  </div>
                </li>
              )
            })}
          </ol>
          <button type="button" className="a-btn" onClick={() => update([...items, { q: '', a: '' }])}>
            Add a question
          </button>
        </>
      )}
    </fieldset>
  )
}

/* ---------- Videos: YouTube or TikTok links, checked as you paste them ---------- */
export function VideosField({ record, setField }) {
  const items = Array.isArray(record.videos) ? record.videos : []
  const update = (next) => setField('videos', next)
  const change = (i, key, val) => update(items.map((it, j) => (j === i ? { ...it, [key]: val } : it)))

  return (
    <fieldset className="a-box">
      <legend>Videos</legend>
      <p className="a-muted">Paste YouTube or TikTok links. They play inside the article, and load only when a reader taps play.</p>

      {items.length > 0 && (
        <ol className="a-repeat">
          {items.map((it, i) => {
            const v = parseVideo(it.url)
            return (
              <li key={i} className="a-repeat__item a-video">
                <div className="a-video__thumb" aria-hidden="true">
                  {v.ok && v.thumb ? <img src={v.thumb} alt="" /> : <span className={`a-video__ph a-video__ph--${v.platform || 'none'}`} />}
                </div>
                <div className="a-video__fields">
                  <div className="a-field">
                    <label htmlFor={`vid-url-${i}`}>Video link</label>
                    <input
                      id={`vid-url-${i}`}
                      value={it.url || ''}
                      placeholder="https://www.youtube.com/watch?v=… or https://www.tiktok.com/@name/video/…"
                      onChange={(e) => change(i, 'url', e.target.value)}
                    />
                    {it.url && (
                      <small className={v.ok ? 'a-ok' : 'a-warn'}>{v.ok ? `✓ ${v.label} recognised` : v.reason}</small>
                    )}
                  </div>
                  <div className="a-field">
                    <label htmlFor={`vid-title-${i}`}>Caption (optional)</label>
                    <input
                      id={`vid-title-${i}`}
                      value={it.title || ''}
                      placeholder="e.g. My keynote at Web Summit Vancouver"
                      onChange={(e) => change(i, 'title', e.target.value)}
                    />
                  </div>
                  <button type="button" className="a-icon a-icon--danger" onClick={() => update(items.filter((_, j) => j !== i))}>
                    Remove video
                  </button>
                </div>
              </li>
            )
          })}
        </ol>
      )}

      <div className="a-inline">
        <button type="button" className="a-btn" onClick={() => update([...items, { url: '', title: '' }])}>
          Add a video
        </button>
        {items.length > 0 && (
          <label className="a-select">
            Show videos
            <select value={record.video_position || 'bottom'} onChange={(e) => setField('video_position', e.target.value)}>
              <option value="top">At the top, under the cover</option>
              <option value="bottom">After the article</option>
            </select>
          </label>
        )}
      </div>
    </fieldset>
  )
}

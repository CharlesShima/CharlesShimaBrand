export async function onRequestGet(context) {
  const res = await context.next()
  const type = res.headers.get('content-type') || ''
  if (!type.includes('text/html')) return res
  const origin = new URL(context.request.url).origin
  let html = await res.text()
  html = html.split('https://shimacharles.ca/og-image.jpg').join(origin + '/og-image.jpg')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' } })
}

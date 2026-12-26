export function mergeTestimonialAvatars(quotes, testimonials = []) {
  return quotes.map((quote) => {
    const cmsTestimonial = testimonials.find(
      (item) => (item.name || '').trim().toLowerCase() === quote.name.trim().toLowerCase(),
    )
    const avatar =
      cmsTestimonial?.avatar ||
      cmsTestimonial?.avatar_url ||
      cmsTestimonial?.image_url ||
      cmsTestimonial?.photo_url ||
      cmsTestimonial?.photo ||
      cmsTestimonial?.image

    return avatar ? { ...quote, avatar } : quote
  })
}

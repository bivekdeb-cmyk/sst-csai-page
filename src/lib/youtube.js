export function embedUrl(id) {
  return /^[A-Za-z0-9_-]{11}$/.test(id ?? "")
    ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
    : null;
}

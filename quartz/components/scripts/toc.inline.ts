const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const slug = entry.target.id
    const tocEntryElements = document.querySelectorAll(`a[data-for="${slug}"]`)
    const windowHeight = entry.rootBounds?.height
    if (windowHeight && tocEntryElements.length > 0) {
      if (entry.boundingClientRect.y < windowHeight) {
        tocEntryElements.forEach((tocEntryElement) => tocEntryElement.classList.add("in-view"))
      } else {
        tocEntryElements.forEach((tocEntryElement) => tocEntryElement.classList.remove("in-view"))
      }
    }
  }
})

function toggleToc(this: HTMLElement) {
  this.classList.toggle("collapsed")
  this.setAttribute(
    "aria-expanded",
    this.getAttribute("aria-expanded") === "true" ? "false" : "true",
  )
  const content = this.nextElementSibling as HTMLElement | undefined
  if (!content) return
  content.classList.toggle("collapsed")
}

function setupToc() {
  for (const toc of document.getElementsByClassName("toc")) {
    const button = toc.querySelector(".toc-header")
    const content = toc.querySelector(".toc-content")
    if (!button || !content) return
    button.addEventListener("click", toggleToc)
    window.addCleanup(() => button.removeEventListener("click", toggleToc))
  }
}

function updateActive() {
  const headers = Array.from(
    document.querySelectorAll<HTMLElement>(
      "article h1[id], article h2[id], article h3[id], article h4[id]",
    ),
  )
  const links = document.querySelectorAll<HTMLElement>(".toc a[data-for]")
  if (links.length === 0) return
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
  const tocSlugs = new Set(Array.from(links, (a) => a.dataset.for))
  const tracked = headers.filter((h) => tocSlugs.has(h.id))
  let current = tracked[0]
  for (const h of tracked) {
    if (h.getBoundingClientRect().top <= 140) current = h
  }
  if (atBottom && tracked.length > 0) current = tracked[tracked.length - 1]
  links.forEach((a) => a.classList.toggle("active", !!current && a.dataset.for === current.id))
}

function setupTocScroll() {
  updateActive()
  window.addEventListener("scroll", updateActive, { passive: true })
  window.addCleanup(() => window.removeEventListener("scroll", updateActive))

  const list = document.querySelector<HTMLElement>(".toc ul.toc-content")
  if (!list) return
  let timer: number | undefined
  const onScroll = () => {
    list.classList.add("scrolling")
    window.clearTimeout(timer)
    timer = window.setTimeout(() => list.classList.remove("scrolling"), 800)
  }
  list.addEventListener("scroll", onScroll, { passive: true })
  window.addCleanup(() => list.removeEventListener("scroll", onScroll))
}

document.addEventListener("nav", () => {
  setupToc()
  setupTocScroll()

  // update toc entry highlighting
  observer.disconnect()
  const headers = document.querySelectorAll("h1[id], h2[id], h3[id], h4[id], h5[id], h6[id]")
  headers.forEach((header) => observer.observe(header))
})

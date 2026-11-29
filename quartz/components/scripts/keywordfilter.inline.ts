document.addEventListener("nav", () => {
  const root = document.querySelector<HTMLElement>(".keyword-filter")
  if (!root) return

  const mode = root.dataset.mode === "or" ? "or" : "and"
  const chips = Array.from(root.querySelectorAll<HTMLButtonElement>("button.kw-chip[data-kw]"))
  const valid = new Set(chips.map((c) => c.dataset.kw!).filter((k) => k !== ""))
  const items = Array.from(document.querySelectorAll<HTMLElement>("li.kw-item"))
  const status = root.querySelector<HTMLElement>(".kw-status")
  const empty = document.querySelector<HTMLElement>(".kw-empty")

  const selected = new Set<string>()
  const param = new URLSearchParams(window.location.search).get("k")
  if (param) {
    for (const k of param.split(",")) if (valid.has(k)) selected.add(k)
  }

  const apply = () => {
    let shown = 0
    for (const li of items) {
      const tags = (li.dataset.tags ?? "").split(",").filter(Boolean)
      const sel = [...selected]
      const ok =
        sel.length === 0 ||
        (mode === "and" ? sel.every((k) => tags.includes(k)) : sel.some((k) => tags.includes(k)))
      li.hidden = !ok
      if (ok) shown++
    }
    for (const chip of chips) {
      const k = chip.dataset.kw!
      const pressed = k === "" ? selected.size === 0 : selected.has(k)
      chip.setAttribute("aria-pressed", String(pressed))
    }
    for (const t of document.querySelectorAll<HTMLElement>("button.kw-tag[data-kw]")) {
      t.classList.toggle("active", selected.has(t.dataset.kw!))
    }
    if (status) status.textContent = `${shown} / ${items.length}`
    if (empty) empty.hidden = shown !== 0

    const url = new URL(window.location.href)
    if (selected.size > 0) url.searchParams.set("k", [...selected].join(","))
    else url.searchParams.delete("k")
    history.replaceState(history.state, "", url)
  }

  const toggle = (k: string) => {
    if (k === "") selected.clear()
    else if (selected.has(k)) selected.delete(k)
    else selected.add(k)
    apply()
  }

  const handlers: [Element, () => void][] = []
  for (const el of [...chips, ...document.querySelectorAll<HTMLElement>("button.kw-tag[data-kw]")]) {
    const fn = () => toggle(el.dataset.kw ?? "")
    el.addEventListener("click", fn)
    handlers.push([el, fn])
  }
  window.addCleanup(() => handlers.forEach(([el, fn]) => el.removeEventListener("click", fn)))

  apply()
})

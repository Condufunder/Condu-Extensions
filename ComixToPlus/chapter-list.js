// SPDX-License-Identifier: GPL-3.0-only
// Runs inside Paperback's WebView. Read only the title's rendered list. The
// site can render rows without calling JSON.parse in the main page context.
async function readComixChapters(hid, page, offset, total, previous, limit) {
  const rows = [], seen = new Set(previous)
  const started = Date.now()
  let advanced = started, clicked = 0, retried = false, scrolled = false
  let seekFrom = 0, seekTime = 0, seekAttempts = 0, sawItems = false, reason
  const finish = (issue, next) => JSON.stringify({rows, total, issue, next, page})
  const text = el => (el?.textContent || '').replace(/\s+/g, ' ').trim()
  const number = str => {
    const match = str.match(/-?\d+(?:\.\d+)?/)
    return match ? Number(match[0]) : undefined
  }
  function readRow(anchor) {
    let link
    try { link = new URL(anchor.getAttribute('href'), 'https://comix.li/') } catch { return }
    const path = link.pathname.match(/^\/title\/([^/]+)\/(\d+)-chapter-[^/]+\/?$/)
    if (!path || link.origin !== 'https://comix.li' || path[1].split('-')[0] !== hid) return
    const label = text(anchor.querySelector('.mchap-row__ch'))
    const num = number(label) ?? number(link.pathname.split('-chapter-').pop())
    if (!Number.isFinite(num)) return
    const row=anchor.closest?.('.mchap-row,.mchap-item,li')||anchor
    const group = row.querySelector('.mchap-row__group')
    const volume = number(text(row.querySelector('.mchap-row__vol,.mchap-row__volume')))
    return {
      id:path[2], url:link.pathname.replace(/\/$/, ''), number:num, volume,
      name:text(anchor.querySelector('.mchap-row__title')),
      language:row.getAttribute('data-lang') || anchor.getAttribute('hreflang') || 'en',
      group:{name:text(group)}, isOfficial:!!row.querySelector('.mchap-row__group.is-official'),
      createdAtFormatted:text(row.querySelector('.mchap-row__time'))
    }
  }

  // Return completed pages to the extension before a long list can exhaust
  // one WebView. Never advance an offset until every release has been read.
  while (true) {
    const now = Date.now()
    if (/^just a moment|^performing security verification/i.test(document.title) ||
        document.querySelector('#challenge-running,#challenge-form')) return finish('verification')
    const panel = document.querySelector('.mpage__chapters')
    if (panel && !scrolled) {
      panel.scrollIntoView?.({block:'start'})
      scrolled = true
    }
    if (panel) {
      // Some compact views have no desktop row wrappers. Only consider
      // chapter links within the title's own panel, never related series.
      const links=Array.from(panel.querySelectorAll('a[href*="-chapter-"]'))
      // Ignore loading placeholders and count a link rendered for both
      // compact and expanded layouts only once.
      const items=Array.from(new Map(links.map(a=>[a.getAttribute('href'),a])).values())
      if (items.length) sawItems=true
      const footer = panel.querySelector('.mchap-foot')
      const hint = text(footer?.querySelector('.mchap-foot__hint')).replace(/,/g,'')
      const range = hint.match(/(\d+)\s*(?:to|[-–])\s*(\d+)\s*(?:of|\/)\s*(\d+)/i)
      const current = Number(text(footer?.querySelector('[aria-current="page"],.npager__num.is-active'))) ||
        (range && Number(range[1])===1 ? 1 : 0)
      const buttons = Array.from(footer?.querySelectorAll('button') || []).filter(b => !b.disabled)
      const numbered = buttons.find(b => text(b) === String(page+1))
      const next = buttons.find(b => /^next\b/i.test(b.getAttribute('aria-label') || b.getAttribute('title') || text(b)))
      const end = offset+items.length
      const rightPage = (!current || current===page) && (!range ||
        (Number(range[1])===offset+1 && Number(range[2])===end && end<=Number(range[3])))
      if (!items.length && !offset && now-started>1200 &&
          /\bno chapters? (?:found|available|yet)|\b0 chapters\b/i.test(text(panel))) return finish('empty')
      if (!items.length && /\btoo many requests\b|\brate limited\b/i.test(text(panel))) return finish('limited')
      if(items.length && !rightPage) reason='range'

      // A resumed WebView can display page 1 even with ?page=6 in the URL.
      // Seek using absolute button labels and verify the range before reading.
      // On narrow layouts the target may be several button windows away.
      if (!rows.length && page>1 && current && current!==page && items.length &&
          now-started>=600 && now-seekTime>=(current===seekFrom ? 1600 : 360)) {
        if (current!==seekFrom) seekAttempts=0
        const direction=Math.sign(page-current)
        const targets=buttons.filter(b=>{
          const n=Number(text(b))
          return n>0 && (n-current)*direction>0 && (page-n)*direction>=0
        }).sort((a,b)=>Math.abs(Number(text(a))-page)-Math.abs(Number(text(b))-page))
        if (targets.length && seekAttempts<2) {
          seekAttempts++
          seekFrom=current
          seekTime=now
          targets[0].click()
        }
      } else if (items.length && rightPage && now-advanced>=240) {
        const batch = items.map(readRow)
        // A page number may change before its links. Never count a stale
        // page twice, or accept another series from a recommendation card.
        const ids = new Set(batch.map(r=>r?.id))
        if (batch.some(r=>!r)) reason='links'
        else if(ids.size!==items.length || batch.some(r=>seen.has(r.id))) reason='repeated'
        else {
          if (range) {
            if (total && total!==Number(range[3])) return finish('changed')
            total=Number(range[3])
          }
          for (const r of batch) { rows.push(r); seen.add(r.id) }
          offset=end
          if (total ? offset===total : !next && !numbered) return finish()
          page++
          // Hand verified links to Paperback regularly instead of waiting for
          // a large title to finish inside one temporary WebView.
          if (now-started>=6800 || rows.length>=limit || !(next||numbered)) return finish(null,page)
          advanced=now
          clicked=page-1
          retried=false
          const button=numbered||next
          button.click()
        }
      } else if (clicked && !retried && current===clicked && now-advanced>1800) {
        // Select an exact page only. Repeating a late Next click can skip it.
        const target = buttons.find(b=>text(b)===String(page))
        retried=true
        if (target) target.click()
      }
    }
    if (now-advanced > (rows.length ? 3400 : 7600)) {
      if (rows.length) return finish(null,page)
      if (!sawItems) return finish(panel || offset ? 'blank' : 'missing')
      return finish(reason||'range')
    }
    await new Promise(resolve=>setTimeout(resolve,120))
  }
}

// SPDX-License-Identifier: GPL-3.0-only
// Runs inside Paperback's WebView. Read only the title's rendered list. The
// site can render rows without calling JSON.parse in the main page context.
async function readComixChapters(hid, page, offset, total, previous, limit, backWidth) {
  const rows = [], seen = new Set(previous)
  let width, newest, triedSort=false
  const started = Date.now()
  let advanced = started, clicked = 0, retried = false, scrolled = false
  let seekFrom = 0, seekTime = 0, seekAttempts = 0, sawItems = false, reason
  // An ascending page is not an exact mirror of a descending page. In
  // particular, releases for one chapter may straddle a page boundary.
  // Keep these links separate from the normal newest-first cursor.
  const finish = (issue, next) => JSON.stringify(newest ?
    {rows:newest,early:backWidth?rows:rows.slice().reverse(),total,issue,next:2,page:1,width} :
    {rows,total,issue,next,page,width})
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
      const label = b => b.getAttribute('aria-label') || b.getAttribute('title') || text(b)
      const last = buttons.find(b => /^last\b/i.test(label(b)))
      const sort = panel.querySelector('.mchap-toolbar__sort button[aria-pressed="true"][title^="Sort by chapter"]')
      const ascending = sort?.getAttribute('title')==='Sort by chapter (asc)'
      const step = backWidth ? -1 : 1
      const numbered = buttons.find(b => text(b) === String(page+step))
      const directionLabel = backWidth ? /^previous\b/i : /^next\b/i
      const next = buttons.find(b => directionLabel.test(label(b)))
      const end = offset+items.length
      // On the return trip offset includes both ends. The displayed range
      // must match the exact page, including a shorter final page.
      const start = backWidth ? (page-1)*backWidth : offset
      if (items.length && range && total && Number(range[3])!==total) return finish('changed')
      const rightPage = (!current || current===page) && (range ?
        Number(range[1])===start+1 && Number(range[2])===start+items.length &&
          start+items.length<=Number(range[3]) && (!backWidth || Number(range[2])===Math.min(page*backWidth,total))
        : !backWidth)
      if (!items.length && !offset && !newest && now-started>1200 &&
          /\bno chapters? (?:found|available|yet)|\b0 chapters\b/i.test(text(panel))) return finish('empty')
      if (!items.length && /\btoo many requests\b|\brate limited\b/i.test(text(panel))) return finish('limited')
      if(items.length && !rightPage) reason='range'

      if (newest && !backWidth && !rows.length && !ascending && now-advanced>=1800) {
        // A click can be ignored during hydration. If the first page
        // stayed put, try the Last button without opening a new view.
        if (sort?.getAttribute('title')!=='Sort by chapter (desc)') return finish()
        newest=undefined
        seen.clear()
      }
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
        // A fresh view can ignore ?page=N. Use the site's Last page
        // control when the destination is closer to the end.
        const lastPage=backWidth && Math.ceil(total/backWidth)
        const useLast=last && lastPage && current<page && lastPage-page<page-current &&
          (!targets.length || lastPage-page<page-Number(text(targets[0])))
        const target=useLast?last:targets[0]
        if (target && seekAttempts<2) {
          seekAttempts++
          seekFrom=current
          seekTime=now
          target.click()
        }
      } else if (items.length && rightPage && now-advanced>=240 &&
          (!newest || (range && (backWidth ? !ascending : ascending)))) {
        const batch = items.map(readRow)
        // A page number may change before its links. Never count a stale
        // page twice, or accept another series from a recommendation card.
        const ids = new Set(batch.map(r=>r?.id))
        if (batch.some(r=>!r)) reason='links'
        else if(ids.size!==items.length || batch.some(r=>seen.has(r.id))) reason='repeated'
        else if(newest && !backWidth && (batch.length!==width || batch.some((r,i)=>
          r.number<(i?batch[i-1]:rows[rows.length-1])?.number || r.number>newest[width-1].number))) reason='range'
        else {
          if (range) total=Number(range[3])
          if (!newest && range && page===1 && !offset && items.length<total &&
              (last || panel.querySelector('.mchap-toolbar__sort'))) width=items.length
          for (const r of batch) seen.add(r.id)
          // Preserve the latest page, then use the live site's Chapter
          // sort in *this* view before any Next clicks or new WebViews.
          // The button can change before the links. seen rejects stale IDs.
          if (!newest && width && !offset && total>=2*width && limit>=2*width) {
            if (!triedSort && sort?.getAttribute('title')==='Sort by chapter (desc)' && !sort.disabled) {
              triedSort=true
              newest=batch
              advanced=now
              sort.click()
              continue
            }
            if (last && !ascending) {
              newest=batch
              backWidth=offset=width
              limit-=width
              page=Math.ceil(total/width)
              advanced=seekTime=now
              seekFrom=seekAttempts=1
              last.click()
              continue
            }
          }
          if (backWidth) rows.unshift(...batch)
          else rows.push(...batch)
          offset=end
          if (newest && !backWidth && offset+2*width>Math.min(total,limit)) return finish()
          if (total ? offset===total : !next && !numbered) return finish()
          clicked=page
          page+=step
          // Hand verified links to Paperback regularly instead of waiting for
          // a large title to finish inside one temporary WebView.
          if (now-started>=6800 || rows.length+(backWidth||1)>limit || !(next||numbered)) return finish(null,page)
          advanced=now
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
    if (now-advanced > (rows.length || newest ? 3400 : 7600)) {
      if (rows.length || newest) return finish(null,page)
      if (!sawItems) return finish(panel || offset ? 'blank' : 'missing')
      return finish(reason||'range')
    }
    await new Promise(resolve=>setTimeout(resolve,120))
  }
}

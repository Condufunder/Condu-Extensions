// SPDX-License-Identifier: GPL-3.0-only
// Run in the same WebView as the ordinary reader. Comix creates a slot for
// every page, but only adds <img> elements near the current reading position.
async function readComixPages(titleId, uploadId) {
  const started=Date.now(), found=new Map()
  let expected=0, readyAt=0, progress=0, lastMove=0, target=0, native
  let observed, observer
  const answer=value=>{
    observer?.disconnect()
    return JSON.stringify(value)
  }
  const issue=reason=>answer({reason,loaded:found.size,expected})
  const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms))
  const asObject=value=>{
    for (let i=0; i<2 && typeof value==='string'; i++) {
      try { value=JSON.parse(value) } catch { return }
    }
    return value && typeof value==='object' ? value : undefined
  }
  function readSlots(main) {
    const slots=new Map()
    for (const slot of main?.querySelectorAll('.rpage-page[data-page]') || []) {
      const n=Number(slot.getAttribute('data-page'))
      if (!Number.isSafeInteger(n) || n<1) continue
      slots.set(n,slot)
      if (found.has(n)) continue
      const img=slot.querySelector('img.rpage-page__img')
      if (!img) continue
      const label=/^Page (\d+)$/i.exec(img.getAttribute('alt') || '')
      if (label && Number(label[1])!==n) continue
      const src=[img.currentSrc,img.src,img.getAttribute('src')].find(s=>/^https:\/\//i.test(s||''))
      if (!src) continue
      found.set(n,src)
      progress=Date.now()
    }
    return slots
  }
  // Keep the upstream result when it is present. The bridge and the inner
  // page list can each arrive either serialized or already decoded.
  Promise.resolve(window.__comixResult__).then(value=>{
    const envelope=asObject(value)
    let data=asObject(envelope?.pages) || envelope
    for(let i=0; i<2 && data?.result; i++) data=asObject(data.result)
    const pages=asObject(data?.pages) || data
    if (Array.isArray(pages?.items) && pages.items.length && pages.items.every(item=>
      typeof item?.url==='string' && item.url.trim())) native=pages
  }).catch(()=>{})

  for (;;) {
    const now=Date.now()
    if (/^just a moment|^performing security verification/i.test(document.title) ||
        document.querySelector('#challenge-form,#challenge-running')) return issue('verification')
    const match=location.pathname.match(/^\/title\/([^/]+)\/(\d+)-chapter-/)
    if (match && (match[1].split('-')[0]!==titleId || match[2]!==uploadId)) return issue('other')
    const main=document.querySelector('.rpage-main')
    if (/\btoo many requests\b|\brate limited\b/i.test((main?.textContent || document.body?.innerText || '').slice(0,450)))
      return issue('limited')
    // A lazy image can be mounted and removed between polls in a view
    // that leaves image downloads to Paperback.
    if (main && main!==observed && typeof MutationObserver==='function') {
      observed=main
      observer?.disconnect()
      observer=new MutationObserver(()=>readSlots(main))
      observer.observe(main,{childList:true,subtree:true,attributes:true,attributeFilter:['src','srcset']})
    }
    const slots=readSlots(main)
    const buttons=Array.from(document.querySelectorAll('.rpage-progress button[aria-label^="Go to page "]'))
    const controls=new Map()
    for(const button of buttons) {
      const num=Number(/^Go to page (\d+)$/.exec(button.getAttribute('aria-label'))?.[1])
      if (num>0) controls.set(num,button)
    }
    if (main && !readyAt) readyAt=now
    const size=Math.max(0,...slots.keys(),...controls.keys())
    if (size>expected) { expected=size; progress=now }
    if (native && (!expected || native.items.length===expected)) return answer({pages:native})
    // A short native capture must not turn a partial set of lazy images
    // into a complete chapter. The page picker is independent of the strip.
    if (native && native.items.length>expected) expected=native.items.length
    if (expected && found.size===expected && controls.size===expected &&
        now-readyAt>=500 && new Set(found.values()).size===expected) {
      const items=Array.from({length:expected},(_,i)=>({url:found.get(i+1)}))
      if (items.every(i=>i.url)) return answer({pages:{baseUrl:'',items}})
    }
    if (now-started>=13700 || (expected && found.size && now-progress>2500)) {
      return issue(expected?'incomplete':main?'empty':'missing')
    }
    if (expected && now-readyAt>=550) {
      let next=1
      while (found.has(next)) next++
      if (next<=expected && (target!==next || now-lastMove>=650)) {
        const button=controls.get(next), slot=slots.get(next)
        // Move only inside this disposable view. A missed click can be
        // retried by scrolling the slot without requesting another document.
        if (target!==next && button && !button.disabled) button.click()
        else slot?.scrollIntoView?.({block:'center',behavior:'instant'})
        target=next
        lastMove=now
      }
    }
    await pause(expected ? 75 : 120)
  }
}

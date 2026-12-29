// SPDX-License-Identifier: GPL-3.0-only
// Store only verified release metadata. No page images, HTML, WebView
// cookies, or reader responses are part of these local checkpoints.
const chapterMaps=new Map(), loading=new Map()
const legacyChapters=base.captureChapters.bind(base)
const maxChapterRows=20000, maxLists=6, freshIndex=6*3600000
function releasePath(url,hid,id) {
  if(typeof url!=='string' || typeof id!=='string') return false
  const m=/^\/title\/([A-Za-z0-9][A-Za-z0-9._~+()@%-]*)\/(\d+)-chapter-[A-Za-z0-9._~+()@%-]+$/.exec(url)
  return !!m && m[1].split('-')[0]===hid && m[2]===id && !/%(?:2f|5c|3f|23|25)/i.test(url)
}
function validReleases(rows,hid,seen=new Set()) {
  return Array.isArray(rows) && rows.length>0 && rows.every(r=>{
    if(!releasePath(r?.url,hid,r?.id) || !Number.isFinite(r.number) || seen.has(r.id)) return false
    seen.add(r.id)
    return true
  })
}
// A partial list has a continuous prefix and, when the site has a last
// page, a continuous suffix. next always names the first unfilled page.
// Only the suffix may include a short page. Never infer missing releases.
function backfillWidth(count,next,total,tail) {
  if (!Number.isSafeInteger(tail) || tail<0 || tail>=count || next<2 || total<=count) return
  const width=(count-tail)/(next-1)
  if (Number.isSafeInteger(width) && width>0 && (!tail || (total-tail)%width===0)) return width
}
function chapterIndex(hid) {
  try {
    const entry=stored('index.'+hid,null)
    if(!entry || !Number.isFinite(entry.at) || entry.at<Date.now()-freshIndex || !Array.isArray(entry.rows) ||
       entry.rows.length>maxChapterRows || !Number.isSafeInteger(entry.total) ||
       (entry.total!==0 && entry.total<entry.rows.length) || !Number.isSafeInteger(entry.next) ||
       entry.next<0 || entry.next>entry.rows.length+1 ||
       (entry.next===0)!==(entry.rows.length===entry.total)) return
    // Through 2.2.3, a saved list contained only the most recent pages.
    // Recognize Comix's 20-row layout without requiring a cache reset.
    if (entry.tail===undefined && entry.next>1 && entry.total>entry.rows.length &&
        entry.rows.length===(entry.next-1)*20) entry.tail=0
    if (entry.tail!=null && !backfillWidth(entry.rows.length,entry.next,entry.total,entry.tail)) return
    const rows=entry.rows.map(([id,number,url,name,language,volume,team,isOfficial,createdAtFormatted])=>
      ({id,number,url,name,language,volume,group:{name:team},isOfficial,createdAtFormatted}))
    if(validReleases(rows,hid)) return {...entry,rows}
  } catch {}
}
function storeIndex(hid,total,next,rows,tail=null) {
  if(!rows.length || rows.length>maxChapterRows) return
  try {
    const saved={at:Date.now(),total,next:next||0,tail,rows:rows.map(r=>[
      r.id,r.number,r.url,r.name,r.language,r.volume,r.group?.name,r.isOfficial,r.createdAtFormatted
    ])}
    const other=stored('indexes',[]).filter(item=>item.id!==hid)
    const keep=[{id:hid,n:rows.length}]
    let n=rows.length
    save('index.'+hid,saved)
    for(const item of other) {
      if(keep.length<maxLists && n+item.n<=maxChapterRows) { keep.push(item); n+=item.n }
      else save('index.'+item.id,null)
    }
    save('indexes',keep)
  } catch { /* storage limits must not block access to the current list */ }
}
function clearIndexes() {
  for(const item of stored('indexes',[])) save('index.'+item.id,null)
  save('indexes',[])
}
function readView(view) {
  let result=view?.result
  for(let i=0;i<2 && typeof result==='string';i++) {
    try { result=JSON.parse(result) } catch { return {issue:'bridge'} }
  }
  return result && Array.isArray(result.rows) ? result : {issue:'bridge'}
}
function chapterProblem(issue,page) {
  const hints={
    bridge:'Paperback returned no chapter data from its web view.',
    blank:'Comix displayed no chapter links in Paperback.',
    missing:'The Comix chapter panel did not appear.',
    range:'Comix did not display the requested chapter range.',
    links:'Comix displayed unexpected chapter links.',
    repeated:'Comix repeated an earlier chapter list.',
    changed:'The Comix release count changed during loading.'
  }
  return Error((hints[issue]||'Comix returned an incomplete chapter list.')+' Page '+page+
    '. Open Comix in source settings to check the site, then refresh chapters.')
}
function checkChapterAccess(status,issue) {
  if(status===429 || issue==='limited') throw Error('Comix has temporarily limited requests (429). Wait a few minutes before refreshing chapters.')
  if(issue==='verification') throw Error('Comix needs website verification. In ComixTo Plus settings tap Open Comix, finish the check, then refresh chapters.')
  if(status===403) throw Error('Comix denied access (403). Use Open Comix in settings to check this title, then refresh chapters.')
}

// Use only public chapter anchors. If the first view is empty, try the
// explicit first page once with the full stylesheet and earlier observation.
async function chapterBatch(url,hid,page,total,rows,userAgent,retry,limit,state,backWidth,tail) {
  const [res,data]=await Application.scheduleRequest({url,method:'GET'})
  checkChapterAccess(res.status)
  if(res.status>=500) return {issue:'server',status:res.status}
  if(res.status<200 || res.status>=300) throw Error('Comix could not load chapter page '+page+' (HTTP '+res.status+').')
  if(state?.done) throw chapterProblem('bridge',page)
  let html=Application.arrayBufferToUTF8String(data)
  if(/<title[^>]*>\s*(?:just a moment|performing security verification)/i.test(html)) checkChapterAccess(200,'verification')
  // Any prior page may be briefly rendered while the page counter advances.
  // Keep the injected script small even when the list spans thousands of
  // releases. The extension additionally validates against the complete set.
  const split=rows.length-(tail||0)
  const prior=rows.length<=160 ? rows : rows.slice(0,20).concat(
    rows.slice(Math.max(20,split-70),split+70),rows.slice(-20))
  const args=[hid,page,rows.length,total,prior.map(r=>r.id),limit,backWidth]
  const call=chapterView+'(...'+JSON.stringify(args)+')'
  let inject='return '+call
  if(retry && /<head\b[^>]*>/i.test(html)) {
    html=html.replace(/<head\b[^>]*>/i,head=>head+'<script>window.__plusList='+call+'</script>')
    inject='return window.__plusList'
  }
  const view=await Application.executeInWebView({
    source:{html,baseUrl:url,loadCSS:retry,loadImages:false,userAgent},
    inject,storage:{cookies:cookieJar.cookiesForUrl(url)}
  })
  if(state?.done) throw chapterProblem('bridge',page)
  const result=readView(view)
  checkChapterAccess(200,result.issue)
  return result
}

// A second, independent reader is available in the original 0.9 source.
// Only accept URLs that identify this exact series and release.
async function originalList(url,hid) {
  const rows=await legacyChapters(url)
  if(!Array.isArray(rows)) return []
  const clean=rows.map(r=>({
    id:String(r?.id),number:r?.number===null || r?.number===''?NaN:Number(r?.number),
    url:String(r?.url||'').replace(/^https:\/\/comix\.li\//,'/').replace(/\/$/,''),
    name:r?.name,group:r?.group,isOfficial:r?.isOfficial,createdAtFormatted:r?.createdAtFormatted,
    language:r?.language,volume:r?.volume
  }))
  return validReleases(clean,hid)?clean:[]
}

base.captureChapters=async pageUrl=>{
  const path=/^https:\/\/comix\.li\/title\/([^/?#]+)$/.exec(pageUrl)
  if(!path) throw Error('Open this Comix title again from Search.')
  const hid=plainId(path[1]).split('-')[0]
  const state=loading.get(hid)||loading.get(path[1])
  const userAgent=await Application.getDefaultUserAgent()
  const started=Date.now()
  const saved=chapterIndex(hid)
  let rows=saved?.next?saved.rows.slice():[], next=saved?.next||1
  let tail=saved?.tail??null
  let total=saved?.next?saved.total:0, seen=new Set(rows.map(r=>r.id))
  let retry=false, restarted=false, batches=0
  function visible(list,notice) {
    if(state) state.notice=notice
    return list
  }
  function partial() {
    const label='Partial list · '+rows.length+(total?' of '+total:'')+' releases · Refresh Chapters for more'
    // A short refresh should not remove known chapters from a complete index.
    if(saved && !saved.next && saved.rows.length>rows.length)
      return visible(saved.rows,'Saved list · Refresh Chapters for updates')
    if(state && tail) state.tail=tail
    return visible(rows,label)
  }
  for (;;) {
    const width=backfillWidth(rows.length,next,total,tail)
    const page=width?Math.ceil((total-tail)/width):next
    const url=pageUrl+(retry?(page===1?'?page=1':''):page===1?'':'?page='+page)
    const probe=page===1 && saved && !saved.next && !restarted
    const result=await chapterBatch(url,hid,page,total,rows,userAgent,retry,probe?1:120,state,width,tail)
    const reason=result.issue
    if(reason==='empty') throw Error('Comix has no chapters listed for this title. Check the series in Open Comix.')
    if(reason==='blank' || reason==='bridge' || reason==='missing' || reason==='range' || reason==='server') {
      if(!retry && reason!=='server') { retry=true; continue }
      if(rows.length) return partial()
      if(saved && !saved.next) return visible(saved.rows,'Saved list · Refresh Chapters for updates')
      if(reason==='server') throw Error('Comix could not load chapter page '+page+' (HTTP '+result.status+').')
      if(page===1 && reason!=='range') {
        const fallback=await originalList(pageUrl,hid)
        if(fallback.length) return visible(fallback,'Alternate list · Refresh Chapters to check for more')
      }
      throw chapterProblem(reason,page)
    }
    if(reason==='changed' || (total && result.total!==total)) {
      if(!restarted) {
        rows=[]; seen=new Set(); next=1; tail=null; total=0; retry=false; restarted=true
        continue
      }
      throw chapterProblem('changed',result.page||page)
    }
    if(reason) throw chapterProblem(reason,result.page||page)
    retry=false
    if(!validReleases(result.rows,hid,seen)) throw chapterProblem('links',page)
    total=result.total
    if(!Number.isSafeInteger(total) || total<0) throw chapterProblem('range',page)
    const size=rows.length+result.rows.length
    const resume=result.next
    if(resume!=null && (!Number.isSafeInteger(resume) || (total && size>=total))) throw chapterProblem('range',page)
    if(resume==null && total && total!==size) throw chapterProblem('range',result.page||page)
    if(probe && total===saved.total && result.rows.every((r,i)=>r.id===saved.rows[i]?.id))
      return visible(saved.rows)
    if(width) {
      const remaining=total-tail-result.rows.length
      if(remaining%width!==0 || (resume!=null && (resume!==remaining/width || resume<next || resume>=page)))
        throw chapterProblem('range',page)
      rows.splice(rows.length-tail,0,...result.rows)
      tail+=result.rows.length
    } else {
      if(resume!=null && (resume<=page || resume>page+result.rows.length)) throw chapterProblem('range',page)
      rows.push(...result.rows)
      if(resume!=null) {
        next=resume
        if(result.width && result.width===backfillWidth(size,next,total,0)) tail=0
      }
    }
    if(state) state.progress=rows.length
    if(resume==null) {
      storeIndex(hid,total||rows.length,0,rows)
      return visible(rows)
    }
    batches++
    storeIndex(hid,total,next,rows,tail)
    // Give the oldest page a turn even when the newest batch alone used
    // the time budget. Subsequent refreshes continue closing the gap.
    if(batches>=4 || (tail!==0 && Date.now()-started>=16000)) return partial()
  }
}

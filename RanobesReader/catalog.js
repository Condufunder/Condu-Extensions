// SPDX-License-Identifier: GPL-3.0-only
// Adapted from Condufunder’s 0.8 Ranobes Reader. Only parse data, never run site scripts.
const clean = value => String(value || '').replace(/\s+/g,' ').trim()
const hex = value => /^#?[0-9a-f]{6}$/i.test(clean(value)) ? '#'+clean(value).replace(/^#/,'').toLowerCase() : ''
function styleFor(theme,face,size,leading,bg,fg){
  const pair = themes[theme] || themes.amoled
  let paper=pair[1], ink=pair[2]
  if(theme==='custom'){
    paper=hex(bg)||paper; ink=hex(fg)||ink
    if(paper===ink) throw Error('Choose two different custom colors.')
  }
  return {face,size,leading,bg:paper,fg:ink}
}
function localPath(raw,kind) {
  // Index links sometimes use the site's .top alias. Keep only a checked
  // relative path. Requests always go to the configured .net host.
  const path=clean(raw).replace(/^(?:https?:)?\/\/(?:www\.)?ranobes\.(?:net|top)\//i,'/').split(/[?#]/)[0]
  if(!path || /^(?:[a-z]+:|\/\/)/i.test(path) || /[\s\\]/.test(path) || path.indexOf('..')!==-1) return ''
  const s=path[0]==='/'?path:'/'+path
  if(kind==='novel') return /^\/novels\/\d+-[^/]+\.html$/i.test(s) ? s : ''
  if(kind==='chapter') return /^\/[^/]+-\d+\/\d+\.html$/i.test(s) ? s : ''
  return /^\/(?:uploads|templates|images)\//.test(s)?s:''
}
function mustPath(id,kind) {
  const path=localPath(id,kind)
  if(!path) throw Error('Invalid Ranobes '+kind+' link. Find the novel again in Search.')
  return path
}
function imageFor(container){
  const figure=container.find('figure.cover, .fit-cover, i.image.cover').first()
  const image=figure.find('img').first()
  for(const el of [figure,image]){
    const css=(el.attr('style')||'').match(/url\(\s*['"]?([^\s'")]+)/i)
    for(const value of [el.attr('data-src'),el.attr('data-original'),el.attr('data-lazy-src'),el.attr('src'),css && css[1]]) {
      const path=localPath(value,'image')
      if(path) return origin+path
    }
  }
  return media+'icon.png'
}
// Update links lead to individual chapters. Rebuild the same novel path
// used by title search so opening a card preserves the library identity.
function updateNovel(card){
  const path=localPath(card.find('a[href]').first().attr('href'),'chapter')
  const match=path.match(/^\/([^/]+)-(\d+)\/\d+\.html$/i)
  return match?localPath('/novels/'+match[2]+'-'+match[1]+'.html','novel'):''
}
function updateLabel(card) {
  const chapter=clean(card.find('.subtitle').first().text())
  const match=/^chapter\s+(\d+(?:\.\d+)?)/i.exec(chapter)
  const age=clean(card.find('em').first().text())
  return [match?'Ch. '+match[1]:chapter,age].filter(Boolean).join(' · ')
}
function viewLabel(card) {
  const stat=card.find('.meta_author[title]').toArray().map(el=>el.attribs.title)
    .find(title=>/^(?:unique\s+)?views\s*:/i.test(title))
  const digits=stat && stat.replace(/[^\d]/g,'')
  return digits?digits.replace(/\B(?=(\d{3})+(?!\d))/g,',')+' views':''
}
function catalog($,updates,order,seen) {
  const rows=[]
  const selector=updates?'div.block.story_line.story_line-img':'article.block.story.shortstory, article.rank-story'
  $(selector).each((_,node)=>{
    const card=$(node), link=card.find('h2.title a').first()
    const mangaId=updates?updateNovel(card):localPath(link.attr('href'),'novel')
    const title=clean(updates?card.find('h3.title').first().text():link.text())
    if(!mangaId||!title) return
    const key=mangaId.match(/^\/novels\/(\d+)-/)[1]
    if(seen.has(key)) return
    seen.add(key)
    const item={mangaId,title,image:imageFor(card),contentRating:updates?'ADULT':tools.rating(card.find('.r-rate .grey a, .rank-story-genre a').toArray().map(el=>clean($(el).text())))}
    const time=card.find('.up_label time, time[data-ago]').first()
    const seconds=Number(time.attr('data-ago')) || Date.parse(time.attr('datetime')||'')/1000 || 0
    const subtitle=updates?updateLabel(card):order==='popular'?viewLabel(card):order==='latest'?clean(time.text()):''
    if(subtitle)item.subtitle=subtitle
    rows.push({item,seconds})
  })
  return {rows,more:$('.navigation .page_next a, a[rel="next"]').length>0}
}
// Read JSON directly from the response. Some 0.8 Cheerio builds omit script
// text. Never run site code, including the JSON.parse bootstrap script.
function indexPayload(html){
  const scripts=/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi
  let block,legacy
  while((block=scripts.exec(html))){
    const body=block[2]
    if(/(?:^|\s)id\s*=\s*(?:"chapters-data"|'chapters-data'|chapters-data(?=\s|$))/i.test(block[1])){
      try{
        const data=JSON.parse(body.trim())
        if(data && Array.isArray(data.chapters) && data.chapters.length)return data
      }catch(_){/* Look for the old format or rendered rows. */}
    }
    const assignment=/window\.__DATA__\s*=\s*(?=\{)/.exec(body)
    if(!assignment || legacy)continue
    const start=assignment.index+assignment[0].length
    let depth=0,quoted=false
    for(let i=start;i<body.length;i++){
      const ch=body[i]
      if(ch==='\\'&&quoted){i++;continue}
      if(ch==='"'){quoted=!quoted;continue}
      if(quoted)continue
      if(ch==='{')depth++
      if(ch==='}'&&--depth===0){
        try{
          const data=JSON.parse(body.slice(start,i+1))
          if(data && Array.isArray(data.chapters) && data.chapters.length)legacy=data
        }catch(_){}
        break
      }
    }
  }
  return legacy
}
function chapterPage(html,number,bookId,cheerio){
  const data=indexPayload(html)
  const rows=[]
  let count=0,pages=number
  if(data){
    if((data.book_id!=null && String(data.book_id)!==bookId) ||
       (data.cstart!=null && Number(data.cstart)!==number))
      throw Error('Ranobes returned another chapter page. Refresh to resume.')
    count=Number(data.count_all||0)
    pages=Number(data.pages_count || (count && data.limit?Math.ceil(count/Number(data.limit)):1))
    const book=localPath(data.book_link,'novel')
    const prefix='/novels/'+bookId+'-'
    const slug=book.startsWith(prefix)?book.slice(prefix.length,-5):''
    for(const row of data.chapters){
      let id=localPath(row && row.link,'chapter')
      if(row && !row.link && slug && /^\d+$/.test(String(row.id)))
        id=localPath('/'+slug+'-'+bookId+'/'+row.id+'.html','chapter')
      if(!id || !id.includes('-'+bookId+'/'))
        throw Error('Ranobes returned an invalid chapter link on list page '+number+'. Refresh chapters.')
      rows.push({id,title:clean(row.title),date:clean(row.date)})
    }
  }else{
    const $=cheerio.load(html)
    $('.chapters__container .cat_block a[href], .cat_block.cat_line > a[href]').each((_,el)=>{
      const a=$(el),id=localPath(a.attr('href'),'chapter')
      if(id.includes('-'+bookId+'/'))rows.push({id,title:clean(a.attr('title')||a.find('h6').text()||a.text()),date:clean(a.find('time').attr('datetime'))})
    })
    $('.navigation a[href], .pagination a[href]').each((_,el)=>{
      const m=($(el).attr('href')||'').match(/\/chapters\/(\d+)\/page\/(\d+)/)
      if(m && m[1]===bookId)pages=Math.max(pages,Number(m[2]))
    })
  }
  if(!rows.length)throw Error('No chapter data on Ranobes list page '+number+'. Check website access in Paperback, then refresh chapters.')
  if(!Number.isSafeInteger(pages)||pages<number||pages>1000||!Number.isSafeInteger(count)||count<0||count>100000)
    throw Error('Invalid chapter count on Ranobes list page '+number+'. Refresh chapters.')
  return {rows,count,pages}
}
function chapterDate(s) {
  const short=/^(\d\d?)\.(\d\d?)\.(\d{2}|\d{4})(?:[ T](\d\d?):(\d\d)(?::(\d\d))?)?$/.exec(s)
  if(short) return new Date(Date.UTC(+short[3]+(short[3].length===2?2000:0),+short[2]-1,+short[1],+short[4]||0,+short[5]||0,+short[6]||0))
  const normalized=/^\d{4}-\d\d-\d\d[ T]\d\d:\d\d(:\d\d)?$/.test(s)?s.replace(' ','T')+'Z':s
  const timestamp=Date.parse(normalized)
  return Number.isFinite(timestamp) ? new Date(timestamp) : undefined
}
function chapterRows(rows) {
  const seen=new Set()
  const list=rows.filter(row=>{if(seen.has(row.id))return false;seen.add(row.id);return true})
  return list.map((row,i)=>{
    const m=/^(?:chapter|ch\.?)\s*#?\s*(\d+(?:\.\d+)?)\s*[:.\-–—]?\s*(.*)$/i.exec(row.title)
    const order=list.length-i
    const fields={id:row.id,chapNum:m?Number(m[1]):order,name:m?m[2]:row.title,langCode:'en',sortingIndex:order}
    const date=chapterDate(row.date)
    if(date) fields.time=date
    return fields
  })
}
// A position is counted from the oldest entry, never from the newest page.
// This keeps IDs stable when new chapters are added at the front of the feed.
const onDemandThreshold=12
function positionAt(index,position){
  if(!Number.isSafeInteger(position)||position<1||position>index.total)
    throw Error('That chapter is outside the current list. Refresh chapters.')
  const fromNewest=index.total-position
  if(fromNewest<index.head)return [1,fromNewest]
  if(position<=index.tail)return [index.pages,index.tail-position]
  const middle=fromNewest-index.head
  return [2+Math.floor(middle/index.width),middle%index.width]
}
function positionRows(index){
  const chapters=[]
  for(let position=index.total;position>=1;position--){
    const [page,offset]=positionAt(index,position)
    const row=index.saved[page] && index.saved[page][offset]
    const number=position+index.shift
    const fields={id:'rn-pos-'+index.number+'-'+position,chapNum:number,langCode:'en',sortingIndex:position}
    if(row){
      const m=/^(?:chapter|ch\.?)\s*#?\s*(\d+(?:\.\d+)?)\s*[:.\-–—]?\s*(.*)$/i.exec(row.title)
      fields.name=m && Number(m[1])===number?m[2]:row.title
      const date=chapterDate(row.date)
      if(date)fields.time=date
    }else{
      fields.name=''
      fields.group='Reading order'
    }
    chapters.push(fields)
  }
  return chapters
}
function paragraphsFrom($){
  const body=$('#arrticle, #article .chapter-content').first()
  if(!body.length) throw Error('No chapter text found. View Ranobes in Paperback to check access, then reopen the chapter.')
  body.find('script,style,noscript,iframe,button,form,svg,template,.free-support,.free-support-top,.free-support-bottom,.pubadx,[hidden],[aria-hidden="true"]').remove()
  const blocks=[]
  let line=''
  const end=()=>{const text=clean(line);if(text)blocks.push(text);line=''}
  function visit(node){
    if(node.type==='text'){line+=node.data;return}
    if(node.type!=='tag')return
    const name=node.name.toLowerCase()
    const separate=/^(?:p|br|div|hr|h[1-6]|li|blockquote|section|pre|tr)$/.test(name)
    if(separate)end()
    if(name==='hr') blocks.push('•  •  •')
    if(name==='td') line+=' '
    if(name==='img' && node.attribs && node.attribs.alt)line+=' ['+node.attribs.alt+'] '
    for(const child of node.children||[])visit(child)
    if(separate)end()
  }
  body.contents().each((_,node)=>visit(node))
  end()
  if(!blocks.length)throw Error('This page has no readable text. Open the chapter on Ranobes to check it.')
  return blocks
}

class BookIndex {
  constructor(){
    this.cheerio={load:tools.load}
    this.active=new Map()
  }
  async html(path){return tools.fetchHtml(origin+path)}
  async loadObject(key){return stored(key,null)}
  async write(key,value){save(key,value?JSON.parse(value):null)}
  async getChapters(id){
    const number=mustPath(id,'novel').match(/^\/novels\/(\d+)-/)[1]
    if(this.active.has(number))return this.active.get(number)
    const pending=this.list(number)
    this.active.set(number,pending)
    try{return await pending}finally{this.active.delete(number)}
  }
  async indexPage(number,n){
    const path='/chapters/'+number+'/'+(n>1?'page/'+n+'/':'')
    return chapterPage(await this.html(path),n,number,this.cheerio)
  }
  async savePositions(index){
    this.currentIndex=index
    try{await this.write('index',JSON.stringify(index))}catch(_){/* Usable for this session. */}
  }
  async positions(number,first,prior){
    const stamp=first.rows.map(r=>r.id).join('|')
    if(prior && prior.format==='positions-v1' && prior.number===number && prior.stamp===stamp &&
       prior.pages===first.pages && (!first.count||prior.total===first.count) && Date.now()-prior.checked<15*60*1000){
      prior.saved[1]=first.rows
      prior.checked=Date.now()
      await this.savePositions(prior)
      return prior
    }
    // Ranobes packs the middle pages but either end can be short. Measure
    // both boundaries and check the calculated size against the site's count.
    const second=await this.indexPage(number,2)
    const last=await this.indexPage(number,first.pages)
    const head=first.rows.length,tail=last.rows.length,width=second.rows.length
    const total=head+tail+width*(first.pages-2)
    if(total>100000 || [first,second,last].some(p=>p.pages!==first.pages || (p.count && p.count!==total)) ||
       new Set([...first.rows,...second.rows,...last.rows].map(row=>row.id)).size!==head+width+tail)
      throw Error('The chapter boundaries changed during loading. Refresh chapters to check them again.')
    const oldest=last.rows[tail-1].title
    const shift=/^(?:chapter|ch\.?)\s*0\b(?!\.\d)/i.test(oldest)?-1:0
    const index={format:'positions-v1',number,stamp,total,head,tail,width,shift,pages:first.pages,
      checked:Date.now(),saved:{1:first.rows,2:second.rows,[first.pages]:last.rows},recent:[]}
    await this.savePositions(index)
    return index
  }
  async resolvePosition(number,position){
    let index=this.currentIndex
    if(!index || index.number!==number)index=await this.loadObject('index')
    if(!index || index.format!=='positions-v1' || index.number!==number || Date.now()-index.checked>15*60*1000){
      const first=await this.indexPage(number,1)
      if(first.pages<=onDemandThreshold)throw Error('The book length changed. Refresh chapters.')
      index=await this.positions(number,first,index)
    }
    const [page,offset]=positionAt(index,position)
    if(!index.saved[page]){
      const result=await this.indexPage(number,page)
      if(result.pages!==index.pages || (result.count && result.count!==index.total) ||
          result.rows.length!==index.width){
        index.checked=0
        await this.savePositions(index)
        throw Error('The chapter index has changed. Refresh chapters and reopen this entry.')
      }
      index.saved[page]=result.rows
      index.recent=index.recent.filter(n=>n!==page)
      index.recent.push(page)
      if(index.recent.length>5)delete index.saved[index.recent.shift()]
      await this.savePositions(index)
    }
    const entry=index.saved[page][offset]
    if(!entry)throw Error('Missing entry on Ranobes list page '+page+'. Refresh chapters.')
    return entry
  }
  async list(number){
    const fetchPage=n=>this.indexPage(number,n)
    const first=await fetchPage(1)
    const stamp=first.rows.map(r=>r.id).join('|')
    const record={number,stamp,total:first.count,limit:first.pages,at:Date.now(),last:1,rows:first.rows.slice()}
    const prior=await this.loadObject('index')
    if(first.pages>onDemandThreshold){
      return positionRows(await this.positions(number,first,prior))
    }
    if(first.pages>1 && prior && prior.number===number && prior.stamp===stamp &&
       prior.total===first.count && prior.limit===first.pages && prior.last>1 && Date.now()-prior.at<15*60*1000){
      const boundary=await fetchPage(prior.last)
      const tail=prior.rows.slice(-boundary.rows.length)
      if(tail.length===boundary.rows.length&&tail.every((row,i)=>row.id===boundary.rows[i].id)){
        record.rows=first.rows.concat(prior.rows.slice(first.rows.length))
        record.last=prior.last
      }
    }
    const save=async()=>{try{await this.write('index',JSON.stringify(record))}catch(_){/* Cache is optional. */}}
    for(let n=record.last+1;n<=first.pages;n++){
      let next
      try{next=await fetchPage(n)}catch(error){if(record.last>1)await save();throw error}
      if((next.count && first.count && next.count!==first.count)||next.pages!==first.pages||
        (record.rows.length && next.rows[0].id===record.rows[record.rows.length-1].id && next.rows.length===1))
        throw Error('The chapter list changed. Refresh chapters to load it again.')
      record.rows.push(...next.rows)
      record.last=n
      if(n%5===0 && n<first.pages) await save()
    }
    const result=chapterRows(record.rows)
    if(record.total>0 && result.length<record.total){
      await this.write('index','')
      throw Error('Only '+result.length+' of '+record.total+' chapters loaded. Refresh chapters to retry.')
    }
    if(first.pages>1)await save()
    return result
  }
}

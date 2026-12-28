// SPDX-License-Identifier: GPL-3.0-only
// Use the normal weekly Browse catalog. Only the page number and sort go to
// Comix. Opening a title (including a library refresh) never records a vote.
const pickShelf = {id:'for-you',title:'For You',type:1,
  subtitle:'Rate titles in ComixTo Plus settings → For You'}
const pickChoices = [
  {id:'unseen',title:'Unseen'}, {id:'seen',title:'Seen'},
  {id:'liked',title:'Liked'}, {id:'skip',title:'Not interested'}
]
const genreChoices = [
  'Action','Adventure','Comedy','Drama','Fantasy','Historical','Horror','Isekai',
  'Gaming','Martial Arts','Mystery','Psychological','Reincarnation','Romance','School Life','Sci-Fi',
  'Slice of Life','Sports','Supernatural','Thriller','Wuxia'
]
// Some list cards have a type and synopsis but no genre objects. These
// additional topic cues let them match tagged series without detail requests.
const topics = [
  ['Action',/\b(action|battles?|warriors?|fighting|duels?|assassins?)\b/i],
  ['Adventure',/\b(adventures?|explorers?|journey|expedition|quest)\b/i],
  ['Comedy',/\b(comedy|hilarious|comedic|sitcom|romcom|antics)\b/i],
  ['Drama',/\b(drama|tragedy|betrayal|heartbreak|reconciliation)\b/i],
  ['Historical',/\b(historical|medieval|feudal|dynasty|joseon|edo period)\b/i],
  ['Horror',/\b(horror|terrifying|nightmares?|haunted|zombies?)\b/i],
  ['Psychological',/\b(psychological|mind games?|manipulat\w*|obsession)\b/i],
  ['Slice of Life',/\b(slice of life|daily life|everyday life|ordinary life)\b/i],
  ['Supernatural',/\b(supernatural|exorcis\w*|ghosts?|yokai|vampires?|psychic)\b/i],
  ['Thriller',/\b(thriller|suspense|serial killer|conspiracy|kidnapped)\b/i],
  ['Wuxia',/\b(wuxia|murim|cultivat(?:ion|ors?|ing)|martial arts?|sects?)\b/i],
  ['Martial Arts',/\b(martial|kung fu|murim|swords?m[ae]n)\b/i],
  ['Isekai',/\b(isekai|another world|other world|transported to)\b/i],
  ['Reincarnation',/\b(reborn|rebirth|reincarnat\w*|regress(?:ion|or|ed))\b/i],
  ['Romance',/\b(romance|romantic|love|crush|girlfriend|boyfriend|dating|fianc[ée]e?)\b/i],
  ['School Life',/\b(high school|classmates?|school life|academy|campus|university)\b/i],
  ['Fantasy',/\b(fantasy|mages?|magic(?:al)?|dragons?|wizards?|demon lord)\b/i],
  ['Gaming',/\b(gamers?|mmorpg|virtual reality|rpg|dungeons?|level[ -]?up|guilds?)\b/i],
  ['Mystery',/\b(detective|murder|mystery|investigat\w*)\b/i],
  ['Sports',/\b(athlete|tournament|baseball|basketball|soccer|football|tennis|volleyball)\b/i],
  ['Sci-Fi',/\b(robots?|sci[ -]?fi|androids?|spaceships?|mecha)\b/i]
]
const pickKey = s=>s.normalize('NFKC').trim().toLowerCase().replace(/[\s_-]+/g,' ')
function pickFeatures(info) {
  const features = new Map()
  function add(type,value) {
    if (Array.isArray(value)) return value.forEach(v=>add(type,v))
    const raw = typeof value==='string'?value:value?.title||value?.name
    if (typeof raw!=='string') return
    const label=raw.replace(/\s+/g,' ').trim().slice(0,70)
    if (!label || /^(other|unknown|safe|mature|adult|nsfw|erotica|pornographic|suggestive)$/i.test(label)) return
    if (/^man(ga|hwa|hua)$/i.test(label)) type='format'
    const key=type+'='+pickKey(label)
    if (!features.has(key)) features.set(key,[type,label])
  }
  add('genre',[info.genres,info.genre,info.tags,info.demographics,info.demographic])
  for(const group of info.tagGroups||[]) add('genre',group.tags)
  add('format',info.type)
  add('creator',[info.authors,info.artists])
  for(const field of [info.author,info.artist])
    add('creator',typeof field==='string'?field.split(/,\s*/):field)
  const story=[info.primaryTitle||info.title,info.synopsis||info.description]
    .filter(v=>typeof v==='string').join(' ').slice(0,2400)
  for (const [label,re] of topics) if (re.test(story)) add('genre',label)
  return Array.from(features.values()).slice(0,28)
}

const votes = ()=>stored('pickVotes',[])
const favored = ()=>stored('favoriteGenres',[])
const suggestions = ()=>stored('suggestions',[])
const invalidatePicks = ()=>Application.invalidateDiscoverSections?.()
function changePick(key,value) {
  save(key,value)
  invalidatePicks()
}
function profileForPicks(ratings) {
  const scores=new Map()
  function learn(features,strength) {
    for(const [type,label] of features||[]) {
      const key=type+'='+pickKey(label)
      const weight=type==='creator'?1.5:type==='format'?0.16:1
      scores.set(key,(scores.get(key)||0)+strength*weight)
    }
  }
  learn(favored().map(label=>['genre',label]),6)
  const history=recent()
  for(const r of ratings.values()) {
    if(r.status==='seen') continue
    const features=r.features?.length ? r.features : history.find(h=>h.id===r.id)?.features
    if(r.status==='liked') learn(features,4)
    if(r.status==='skip') learn(features,-3)
  }
  if(option('recentPicks')) {
    history.slice(0,12).forEach((r,i)=>{
      if(!ratings.has(r.id)) learn(r.features||pickFeatures(r),0.32/(1+i*0.25))
    })
  }
  return features=>{
    let score=0, best=0, reason=''
    for(const [type,label] of features) {
      const points=scores.get(type+'='+pickKey(label))||0
      score+=points
      if(points>best) {
        best=points
        reason=type==='creator'?'By '+label:'Matches '+label
      }
    }
    return {score:score/Math.sqrt(Math.max(1,features.length)),reason}
  }
}

function candidate(m) {
  const slug=String(m.url||'').match(/(?:^|\/)title\/([^/?#]+)/)?.[1]||m.hid
  if(!slug || !m.title || typeof m.title!=='string') return
  let key
  try { key=plainId(base.parsePath(slug)) } catch { return }
  const id=key.split('-')[0]
  return {id,slug:key,title:m.title,imageUrl:base.posterUrl(m.poster),features:pickFeatures(m)}
}
// Keep only the public catalog pages in memory. Re-rank them on every refresh,
// even when the underlying page is shared between concurrent Home requests.
const pickPages=new Map()
async function weeklyPage(page) {
  const cached=pickPages.get(page)
  if(cached && Date.now()-cached.time<120000) return cached.task
  const url=comixHome+'browse?sort=views_7d%3Adesc'+(page>1?'&page='+page:'')
  const task=base.captureBrowse(url)
  pickPages.set(page,{time:Date.now(),task})
  if(pickPages.size>6) pickPages.delete(pickPages.keys().next().value)
  try {
    const result=await task
    if(!result?.items?.length) pickPages.delete(page)
    return result
  }catch(e) {
    pickPages.delete(page)
    throw e
  }
}
async function personalizedPage(metadata) {
  if(!option('showForYou')) return {items:[]}
  const continuation=Number.isSafeInteger(metadata?.page)&&metadata.page>0
  // Remember consecutive fully dismissed pages so the next visit does not
  // start over. Recheck the weekly chart periodically as its order changes.
  const cursor=stored('pickCursor',null)
  const first=cursor?.expires>Date.now() ? cursor.page : 1
  let page=continuation?metadata.page:first
  const returned=new Set(Array.isArray(metadata?.returned)?metadata.returned:[])
  // Look ahead if the user has dismissed a whole page. Bound extra requests
  // in case the site keeps sending the same list with a Next button.
  for(let i=0;i<4;i++,page++) {
    const batch=await weeklyPage(page)
    if(!batch?.items?.length || !option('showForYou')) return {items:[]}
    const ratings=new Map(votes().map(v=>[v.id,v]))
    const rank=profileForPicks(ratings)
    const picks=[]
    for(const raw of batch.items) {
      const row=candidate(raw)
      if(!row || ratings.has(row.id) || returned.has(row.id)) continue
      returned.add(row.id)
      picks.push({...row,...rank(row.features)})
    }
    if(!picks.length && batch.hasNextPage) {
      if(!continuation && returned.size===0) {
        try {save('pickCursor',{page:page+1,expires:Date.now()+6*3600000})} catch {}
      }
      continue
    }
    picks.sort((a,b)=>b.score-a.score)
    if(picks.length) {
      const ids=new Set(picks.map(p=>p.id))
      const list=picks.map(({id,title,features})=>({id,title,features}))
      try {save('suggestions',[...list,...suggestions().filter(v=>!ids.has(v.id))].slice(0,84))} catch {}
    }
    const items=picks.map(p=>({mangaId:p.slug,title:p.title,imageUrl:p.imageUrl,
      type:'simpleCarouselItem',contentRating:'MATURE',subtitle:p.reason||'Trending this week'}))
    return mapSlugs({items,metadata:batch.hasNextPage?{page:page+1,returned:[...returned]}:undefined})
  }
  return {items:[]}
}

// Status is keyed by the original Comix ID. Slug changes, translation,
// renamed library titles and the limited recent-series list cannot expire it.
function setPick(row,status) {
  if(!pickChoices.some(c=>c.id===status)) return
  const rest=votes().filter(v=>v.id!==row.id)
  if(status!=='unseen') {
    const detail=recent().find(r=>r.id===row.id)
    const features=detail?.features?.length ? detail.features : row.features?.length ? row.features :
      suggestions().find(s=>s.id===row.id)?.features || pickFeatures(row)
    rest.unshift({id:row.id,title:row.title||row.id,status,features})
  } else save('pickCursor',null)
  changePick('pickVotes',rest)
}
function voteRow(page,row,saved,title) {
  const id='vote_'+row.id
  const topics=(row.features||[]).filter(([type])=>type==='genre').slice(0,3).map(([,label])=>label)
  return item('menuRow',id,title||preferredTitle(row.id,row.title||row.id),{
    subtitle:topics.join(' · ')||undefined,
    items:pickChoices,value:saved?.status||'unseen',
    onSelect:page.selector(id,status=>setPick(row,status))
  })
}
const statusHelp='Seen hides a title. Liked and Not interested also tune similar picks. Choose Unseen to undo. Only For You changes.'
function favoriteGenresPage(page) {
  const selected=new Set(favored())
  return [section('genres','Favorite Genres',genreChoices.map(label=>
    page.toggle('genre_'+pickKey(label).replace(/ /g,'_'),label,selected.has(label),yes=>{
      const next=new Set(favored())
      if(yes) next.add(label)
      else next.delete(label)
      changePick('favoriteGenres',[...next])
    })),'Favorites boost matching stories. Other genres can still appear.')]
}
function hiddenPage(page,start=0) {
  const saved=votes()
  const rows=saved.slice(start,start+40).map(r=>voteRow(page,r,r))
  if(saved.length>start+40)rows.push(page.link('more_hidden','More titles',p=>hiddenPage(p,start+40)))
  if(!rows.length)rows.push(item('labelRow','none','No hidden titles here',{isSelectable:false}))
  return [section('history','Hidden Titles',rows,'Set a title to Unseen to make it eligible again.')]
}
function pickSettings(page) {
  const saved=new Map(votes().map(v=>[v.id,v]))
  const options=[
    page.toggle('show_for_you','Show For You',option('showForYou'),v=>changePick('showForYou',Boolean(v))),
    page.link('favorite_genres','Favorite Genres',favoriteGenresPage,String(favored().length)),
    page.toggle('recent_picks','Use Recently Opened Titles',option('recentPicks'),v=>changePick('recentPicks',Boolean(v))),
    page.link('hidden_titles','Hidden Titles',p=>hiddenPage(p),String(saved.size))
  ]
  const sections=[section('options','For You',options,statusHelp)]
  const listed=new Set()
  for(const [key,label,list] of [['opened','Recently opened',recent()],['picks','Suggested titles',suggestions()]]) {
    const rows=[]
    for(const r of list) {
      if(listed.has(r.id)) continue
      listed.add(r.id)
      rows.push(voteRow(page,r,saved.get(r.id)))
    }
    if(rows.length)sections.push(section(key,label,rows,'Tap a title to rate it. Refresh Home to see updated picks.'))
  }
  if(!listed.size) sections.push(section('start','Getting started',[
    item('labelRow','tip','Open a series or visit For You on Home',{isSelectable:false})
  ],'Your choices stay in this extension on this device.'))
  return sections
}

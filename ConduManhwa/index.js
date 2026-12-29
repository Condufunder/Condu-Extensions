// SPDX-License-Identifier: GPL-3.0-only
// The archive filenames define the chapter order. The in-page artwork
// sometimes includes revision suffixes, which are not additional chapters.
var source = (function (root, chapters) {
  'use strict'
  const id = 'reverend-insanity'
  const media = root + '/ConduManhwa/'
  const cover = media + 'static/cover.jpg'
  const info = {
    primaryTitle:'Reverend Insanity', secondaryTitles:['Gu Zhen Ren','蛊真人','Master of Gu','Gu Daoist Master'],
    author:'Gu Zhen Ren', contentType:'comic', contentRating:'MATURE', isWebtoon:true,
    thumbnailUrl:cover, bannerUrl:cover, shareUrl:root+'/',
    synopsis:'After five centuries of scheming, Fang Yuan returns to his youth with his memories intact. In a world where power comes from Gu, he gets a second chance to pursue immortality.\n\nSequential Edition · Chapters 1–200. This unofficial vertical comic has 24 panels per chapter.',
    additionalInfo:{Edition:'Sequential Edition',Chapters:'1–200',Language:'English'}
  }
  const listing = {mangaId:id,title:info.primaryTitle,subtitle:'Sequential Edition · Chapters 1–200',
    imageUrl:cover,contentRating:info.contentRating}
  const normalize = text => String(text || '').toLowerCase().replace(/\s+/g,' ').trim()
  const terms = [info.primaryTitle,...info.secondaryTitles,'Fang Yuan',info.additionalInfo.Edition].map(normalize)
  const parts = chapters.map(([number,title,count]) => ({
    number,title,count,chapterId:'ri-'+String(number).padStart(3,'0')
  }))
  const chapterMap = new Map(parts.map(c => [c.chapterId,c]))
  const first = parts[0]
  function verify(key) {
    if (key!==id) throw Error('Open Reverend Insanity from Condu manhwa.')
  }
  const extension = {
    async initialise() {},
    async getDiscoverSections() {
      return [{id:'books',title:'Series',type:2},{id:'start',title:'Start here',type:3}]
    },
    async getDiscoverSectionItems(section,metadata) {
      if (metadata?.page>1) return {items:[]}
      if (section.id==='books') return {items:[{...listing,type:'prominentCarouselItem'}]}
      if (section.id==='start') return {items:[{...listing,type:'chapterUpdatesCarouselItem',
        chapterId:first.chapterId,subtitle:'Ch. '+first.number+' · '+first.title}]}
      return {items:[]}
    },
    async getSortingOptions() { return [] },
    async getSearchResults(query,metadata) {
      const q=normalize(query?.title)
      const match=terms.some(name=>name.includes(q))
      return {items:metadata?.page>1 || !match ? [] : [{...listing}]}
    },
    async getMangaDetails(mangaId) {
      verify(mangaId)
      return {mangaId:id,mangaInfo:{...info}}
    },
    async getChapters(manga) {
      verify(manga.mangaId)
      const sourceManga={...manga,mangaInfo:{...manga.mangaInfo,contentType:'comic',isWebtoon:true}}
      return parts.map(p=>({sourceManga,chapterId:p.chapterId,langCode:'en',chapNum:p.number,
        title:p.title,sortingIndex:p.number,volume:0}))
    },
    async getChapterDetails(chapter) {
      verify(chapter.sourceManga.mangaId)
      const part=chapterMap.get(chapter.chapterId)
      if (!part) throw Error('Unknown chapter. Refresh chapters in Condu manhwa.')
      const folder=media+'sequential/'+String(part.number).padStart(3,'0')+'/'
      return {id:part.chapterId,mangaId:id,type:'images',
        pages:Array.from({length:part.count},(_,i)=>folder+String(i+1).padStart(2,'0')+'.webp')}
    }
  }
  return {ConduManhwa:extension}
})("https://condufunder.github.io/Condu-Extensions",[[1,"No Regrets",12],[2,"Five Hundred Years of Knowledge",12],[3,"Out of My Way",12],[4,"Gu Yue Fang Yuan",12],[5,"The First Human and Three Gu",12],[6,"The Other Twin",12],[7,"The Lesson He Slept Through",12],[8,"A Place in the Sun",12],[9,"Two Offers",12],[10,"A Sliver of Green",12],[11,"The Men Downstairs",12],[12,"The Price of a Toast",12],[13,"Snow in Spring",12],[14,"Follow the White Light",12],[15,"The Man on His Knees",12],[16,"The Price of a Lie",12],[17,"The Cost of a Single Drop",12],[18,"Five Stones and a Half",12],[19,"The Third Presence",12],[20,"The Wrong Brother",12],[21,"Two Names at Dawn",12],[22,"A Blade of Moonlight",12],[23,"The Cost of Keeping Gu",12],[24,"Within Reach",12],[25,"The Light of Spring",12],[26,"Who Gets the Stones",12],[27,"The Price of Leaving",12],[28,"Nothing Down",12],[29,"No Scruples",12],[30,"Again",12],[31,"A Brother's Bruises",12],[32,"Which Brother",12],[33,"The Open Door",12],[34,"An Unequal Fight",12],[35,"In the Guards' Sight",12],[36,"What the Guards Saw",12],[37,"The Back Gate",12],[38,"Names in the Dark",12],[39,"The Bells of May",12],[40,"Twenty Chances",12],[41,"The Fifth Stone",12],[42,"Forty or Five Hundred",12],[43,"A Witness of One",12],[44,"A Cup in Public",12],[45,"The Middleman",12],[46,"A Change in the Picture",12],[47,"The Deal That Died",12],[48,"The Prize He Refused",12],[49,"A Boy Without a Side",12],[50,"Before Sunrise",12],[51,"An Empty Seat",12],[52,"The Inspection",12],[53,"An Unwanted Honor",12],[54,"The Chairman's Toll",12],[55,"The Witnesses",12],[56,"The Sixth Rock Speaks",12],[57,"Three Answers",12],[58,"The Elder's Lesson",12],[59,"The Moon in the Well",12],[60,"Three Inches of Stone",12],[61,"A Bell in the Dark",12],[62,"A Little More Light",12],[63,"Two Gifts by Moonlight",12],[64,"What Hunger Costs",12],[65,"At the Bottom of the Pit",12],[66,"Against the Sun",12],[67,"A Map for a Life",12],[68,"The Heaviest Coal",12],[69,"A Line in the Records",12],[70,"A Meal for Two",12],[71,"The Weight of a Secret",12],[72,"The Price of Loyalty",12],[73,"Seven Minutes Away",12],[74,"The Missing Circles",12],[75,"The Price of Poison",12],[76,"One Finger’s Breadth",12],[77,"A Bag in the Woods",12],[78,"An Invisible Patron",12],[79,"The Sixth Gu",12],[80,"Eight Percent",12],[81,"The Last Name Called",12],[82,"Three Stages",12],[83,"Six Meters",12],[84,"Before the Blade",12],[85,"All Those Voices",12],[86,"An Offer in Public",12],[87,"What a Smile Conceals",12],[88,"A Box of Frozen Earth",12],[89,"An Invitation to Dinner",12],[90,"A Little Frost",12],[91,"We’re Worried About You",12],[92,"The Empty Room",12],[93,"Thirteen Squads",12],[94,"When His Grip Slipped",12],[95,"Just Trying to Help",12],[96,"For Their Sake",12],[97,"Three Judges",12],[98,"The Price of One Attempt",12],[99,"The Unwritten Ingredient",12],[100,"A Thinner Light",12],[101,"The Hidden Elder",12],[102,"Spring in Winter",12],[103,"Sixteen Ledgers",12],[104,"Name Your Price",12],[105,"A Perfect Defeat",12],[106,"Nine Leaves",12],[107,"The Morning Trade",12],[108,"Those Eyes",12],[109,"Early Arrivals",12],[110,"A Number on Paper",12],[111,"Twenty Stones",12],[112,"What He Could Sell",12],[113,"The Third Purchase",12],[114,"The Last Pillar",12],[115,"A Warning in the Dark",12],[116,"Eleven Percent",12],[117,"A River Asleep",12],[118,"A Servant and a Toad",12],[119,"The Last Man They Would Ask",12],[120,"When the Water Lifts",12],[121,"Four Cups",12],[122,"The First Snow",12],[123,"A Paid Absence",12],[124,"What a Leaf Is Worth",12],[125,"Three Blows",12],[126,"Two Leaves",12],[127,"Ten Points an Eye",12],[128,"The Price of Hearing",12],[129,"The Sound Behind the Door",12],[130,"The Last Patrol",12],[131,"The Heart That Hurt",12],[132,"A Better Opponent",12],[133,"No Witnesses",12],[134,"Into the Pack",12],[135,"The Price of Perfection",12],[136,"Where to Strike",12],[137,"One Tenth of Death",12],[138,"Who Is Chasing Whom",12],[139,"A Hundred Steps of Frost",12],[140,"The Fifth Man",12],[141,"The Rings Beneath His Skin",12],[142,"The Last Sense",12],[143,"Three Handfuls",12],[144,"What a Tree Leaves",12],[145,"What the Hero Gets",12],[146,"The Next Word Costs Two",12],[147,"The Cost of a Vine",12],[148,"A Name on the List",12],[149,"Three at the Rear",12],[150,"The Fourth Wolf",12],[151,"A Step Into Darkness",12],[152,"A Trace of Black",12],[153,"Behind a Closed Door",12],[154,"A Reluctant Witness",12],[155,"Two Receipts",12],[156,"The Wound That Made No Sense",12],[157,"What Travels Well",12],[158,"A Different Kind of Visit",12],[159,"The Western Wall",12],[160,"A Roomful of Applause",12],[161,"Willing Hands",12],[162,"Behind the Crystal",12],[163,"The Cost of a Spring",12],[164,"Five Blades",12],[165,"A Debt in Red",12],[166,"One Arm Is Enough",12],[167,"A Fourth Crown",12],[168,"The Clever Beast",12],[169,"Something Worth Seeing",12],[170,"The Man in the Mask",12],[171,"An Honest Coward",12],[172,"The Empty Seat",12],[173,"The Great Immortal",12],[174,"Three Missing Toes",12],[175,"The Wrong Twin",12],[176,"The Price of Duty",12],[177,"The Fifth Stone",12],[178,"The Color of Ink",12],[179,"Who Wrote the Record",12],[180,"Play It Again",12],[181,"A Better Explanation",12],[182,"Beneath the Spring",12],[183,"Red Soil",12],[184,"Without Remorse",12],[185,"The Man in the Coffin",12],[186,"The Cicada Will Not Come",12],[187,"The Fare Upstream",12],[188,"The Monk's Way Out",12],[189,"A Hundred Against One",12],[190,"The Third Clash",12],[191,"A Sky of Wings",12],[192,"The Righteous Twin Cranes",12],[193,"The Investigator's Last Move",12],[194,"No Way Back In",12],[195,"One Last Sight",12],[196,"Against the Current",12],[197,"A Step to the Right",12],[198,"A Hundred Lives",12],[199,"Two Roads off the Mountain",12],[200,"The Yellow Dragon River",12]])

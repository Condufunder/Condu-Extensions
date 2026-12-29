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
    synopsis:'After five centuries of scheming, Fang Yuan returns to his youth with his memories intact. In a world where power comes from Gu, he gets a second chance to pursue immortality.\n\nUnofficial vertical comic adaptation. This edition includes chapters 1–200.',
    additionalInfo:{Edition:'Vertical comic',Chapters:'1–200',Language:'English'}
  }
  const listing = {mangaId:id,title:info.primaryTitle,subtitle:'Chapters 1–200 · English',
    imageUrl:cover,contentRating:info.contentRating}
  const normalize = text => String(text || '').toLowerCase().replace(/\s+/g,' ').trim()
  const terms = [info.primaryTitle,...info.secondaryTitles,'Fang Yuan'].map(normalize)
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
      const folder=media+'ri/'+String(part.number).padStart(3,'0')+'/'
      return {id:part.chapterId,mangaId:id,type:'images',
        pages:Array.from({length:part.count},(_,i)=>folder+String(i+1).padStart(2,'0')+'.jpg')}
    }
  }
  return {ConduManhwa:extension}
})("https://condufunder.github.io/Condu-Extensions",[[1,"No Regrets",14],[2,"Five Hundred Years of Knowledge",14],[3,"Out of My Way",14],[4,"Gu Yue Fang Yuan",16],[5,"The First Human and Three Gu",17],[6,"The Other Twin",13],[7,"The Lesson He Slept Through",13],[8,"A Place in the Sun",13],[9,"Two Offers",13],[10,"A Sliver of Green",13],[11,"The Men Downstairs",13],[12,"The Price of a Toast",13],[13,"Snow in Spring",13],[14,"Follow the White Light",12],[15,"The Man on His Knees",13],[16,"The Price of a Lie",13],[17,"The Cost of a Single Drop",13],[18,"Five Stones and a Half",13],[19,"The Third Presence",12],[20,"The Wrong Brother",13],[21,"Two Names at Dawn",13],[22,"A Blade of Moonlight",13],[23,"The Cost of Keeping Gu",13],[24,"Within Reach",13],[25,"The Light of Spring",13],[26,"Who Gets the Stones",13],[27,"The Price of Leaving",13],[28,"Nothing Down",13],[29,"No Scruples",13],[30,"Again",13],[31,"A Brother's Bruises",10],[32,"Which Brother",11],[33,"The Open Door",10],[34,"An Unequal Fight",10],[35,"In the Guards' Sight",11],[36,"What the Guards Saw",11],[37,"The Back Gate",11],[38,"Names in the Dark",10],[39,"The Bells of May",10],[40,"Twenty Chances",9],[41,"The Fifth Stone",10],[42,"Forty or Five Hundred",10],[43,"A Witness of One",10],[44,"A Cup in Public",10],[45,"The Middleman",11],[46,"A Change in the Picture",11],[47,"The Deal That Died",11],[48,"The Prize He Refused",11],[49,"A Boy Without a Side",10],[50,"Before Sunrise",11],[51,"An Empty Seat",11],[52,"The Inspection",11],[53,"An Unwanted Honor",11],[54,"The Chairman's Toll",11],[55,"The Witnesses",11],[56,"The Sixth Rock Speaks",11],[57,"Three Answers",11],[58,"The Elder's Lesson",10],[59,"The Moon in the Well",11],[60,"Three Inches of Stone",11],[61,"A Bell in the Dark",10],[62,"A Little More Light",10],[63,"Two Gifts by Moonlight",11],[64,"What Hunger Costs",10],[65,"At the Bottom of the Pit",10],[66,"Against the Sun",11],[67,"A Map for a Life",11],[68,"The Heaviest Coal",10],[69,"A Line in the Records",11],[70,"A Meal for Two",11],[71,"The Weight of a Secret",11],[72,"The Price of Loyalty",11],[73,"Seven Minutes Away",11],[74,"The Missing Circles",10],[75,"The Price of Poison",10],[76,"One Finger’s Breadth",10],[77,"A Bag in the Woods",10],[78,"An Invisible Patron",10],[79,"The Sixth Gu",10],[80,"Eight Percent",10],[81,"The Last Name Called",10],[82,"Three Stages",10],[83,"Six Meters",10],[84,"Before the Blade",10],[85,"All Those Voices",10],[86,"An Offer in Public",10],[87,"What a Smile Conceals",10],[88,"A Box of Frozen Earth",10],[89,"An Invitation to Dinner",11],[90,"A Little Frost",11],[91,"We’re Worried About You",11],[92,"The Empty Room",11],[93,"Thirteen Squads",11],[94,"When His Grip Slipped",11],[95,"Just Trying to Help",11],[96,"For Their Sake",11],[97,"Three Judges",11],[98,"The Price of One Attempt",11],[99,"The Unwritten Ingredient",10],[100,"A Thinner Light",11],[101,"The Hidden Elder",11],[102,"Spring in Winter",11],[103,"Sixteen Ledgers",10],[104,"Name Your Price",10],[105,"A Perfect Defeat",11],[106,"Nine Leaves",11],[107,"The Morning Trade",11],[108,"Those Eyes",11],[109,"Early Arrivals",10],[110,"A Number on Paper",10],[111,"Twenty Stones",11],[112,"What He Could Sell",11],[113,"The Third Purchase",11],[114,"The Last Pillar",11],[115,"A Warning in the Dark",11],[116,"Eleven Percent",11],[117,"A River Asleep",11],[118,"A Servant and a Toad",11],[119,"The Last Man They Would Ask",10],[120,"When the Water Lifts",11],[121,"Four Cups",11],[122,"The First Snow",10],[123,"A Paid Absence",11],[124,"What a Leaf Is Worth",10],[125,"Three Blows",10],[126,"Two Leaves",11],[127,"Ten Points an Eye",11],[128,"The Price of Hearing",11],[129,"The Sound Behind the Door",10],[130,"The Last Patrol",11],[131,"The Heart That Hurt",11],[132,"A Better Opponent",11],[133,"No Witnesses",11],[134,"Into the Pack",11],[135,"The Price of Perfection",11],[136,"Where to Strike",11],[137,"One Tenth of Death",11],[138,"Who Is Chasing Whom",11],[139,"A Hundred Steps of Frost",10],[140,"The Fifth Man",11],[141,"The Rings Beneath His Skin",11],[142,"The Last Sense",11],[143,"Three Handfuls",11],[144,"What a Tree Leaves",11],[145,"What the Hero Gets",11],[146,"The Next Word Costs Two",11],[147,"The Cost of a Vine",11],[148,"A Name on the List",10],[149,"Three at the Rear",11],[150,"The Fourth Wolf",11],[151,"A Step Into Darkness",10],[152,"A Trace of Black",11],[153,"Behind a Closed Door",10],[154,"A Reluctant Witness",10],[155,"Two Receipts",11],[156,"The Wound That Made No Sense",10],[157,"What Travels Well",11],[158,"A Different Kind of Visit",11],[159,"The Western Wall",11],[160,"A Roomful of Applause",10],[161,"Willing Hands",10],[162,"Behind the Crystal",10],[163,"The Cost of a Spring",9],[164,"Five Blades",10],[165,"A Debt in Red",10],[166,"One Arm Is Enough",9],[167,"A Fourth Crown",10],[168,"The Clever Beast",9],[169,"Something Worth Seeing",9],[170,"The Man in the Mask",10],[171,"An Honest Coward",10],[172,"The Empty Seat",9],[173,"The Great Immortal",10],[174,"Three Missing Toes",9],[175,"The Wrong Twin",10],[176,"The Price of Duty",9],[177,"The Fifth Stone",9],[178,"The Color of Ink",9],[179,"Who Wrote the Record",9],[180,"Play It Again",9],[181,"A Better Explanation",10],[182,"Beneath the Spring",10],[183,"Red Soil",9],[184,"Without Remorse",9],[185,"The Man in the Coffin",9],[186,"The Cicada Will Not Come",9],[187,"The Fare Upstream",9],[188,"The Monk's Way Out",10],[189,"A Hundred Against One",10],[190,"The Third Clash",11],[191,"A Sky of Wings",10],[192,"The Righteous Twin Cranes",9],[193,"The Investigator's Last Move",10],[194,"No Way Back In",9],[195,"One Last Sight",10],[196,"Against the Current",11],[197,"A Step to the Right",11],[198,"A Hundred Lives",13],[199,"Two Roads off the Mountain",14],[200,"The Yellow Dragon River",14]])

// SPDX-License-Identifier: GPL-3.0-only
// The archive filenames define the chapter order. The in-page artwork
// sometimes includes revision suffixes, which are not additional chapters.
var source = (function (root, chapters, editions) {
  'use strict'
  const id = 'reverend-insanity'
  const media = root + '/ConduManhwa/'
  const cover = media + 'static/cover.jpg'
  const ranges = editions.map(e=>e.name+' · Chapters '+e.first+'–'+e.last)
  const chapterRange = '1–'+chapters.length
  const info = {
    primaryTitle:'Reverend Insanity', secondaryTitles:['Gu Zhen Ren','蛊真人','Master of Gu','Gu Daoist Master'],
    author:'Gu Zhen Ren', contentType:'comic', contentRating:'MATURE', isWebtoon:true,
    thumbnailUrl:cover, bannerUrl:cover, shareUrl:root+'/',
    synopsis:'After five centuries of scheming, Fang Yuan returns to his youth with his memories intact. In a world where power comes from Gu, he gets a second chance to pursue immortality.\n\nUnofficial vertical adaptation.\n'+ranges.join('\n'),
    additionalInfo:{Edition:editions.map(e=>e.name).join(' / '),Chapters:chapterRange,Language:'English'}
  }
  const listing = {mangaId:id,title:info.primaryTitle,subtitle:'Chapters '+chapterRange+' · English',
    imageUrl:cover,contentRating:info.contentRating}
  const normalize = text => String(text || '').toLowerCase().replace(/\s+/g,' ').trim()
  const terms = [info.primaryTitle,...info.secondaryTitles,'Fang Yuan',...editions.map(e=>e.name)].map(normalize)
  const parts = chapters.map(([number,title,count]) => ({
    edition:editions.find(e=>number>=e.first && number<=e.last),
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
      const folder=part.edition.root+String(part.number).padStart(3,'0')+'/'
      return {id:part.chapterId,mangaId:id,type:'images',
        pages:Array.from({length:part.count},(_,i)=>folder+String(i+1).padStart(2,'0')+'.'+part.edition.ext)}
    }
  }
  return {ConduManhwa:extension}
})("https://condufunder.github.io/Condu-Extensions",[[1,"No Regrets",24],[2,"Five Hundred Years of Knowledge",31],[3,"Out of My Way",23],[4,"Gu Yue Fang Yuan",22],[5,"The First Human and Three Gu",23],[6,"The Road to the Future Will Be Interesting",23],[7,"The Lesson He Slept Through",24],[8,"A Place in the Sun",24],[9,"Two Offers",46],[10,"A Sliver of Green",24],[11,"The Men Downstairs",23],[12,"The Price of a Toast",32],[13,"Snow in Spring",24],[14,"Follow the White Light",23],[15,"The Man on His Knees",24],[16,"The Price of a Lie",24],[17,"The Cost of a Single Drop",23],[18,"Five Stones and a Half",31],[19,"The Third Presence",24],[20,"The Wrong Brother",24],[21,"Two Names at Dawn",24],[22,"A Blade of Moonlight",24],[23,"The Cost of Keeping Gu",24],[24,"Within Reach",23],[25,"The Light of Spring",22],[26,"Who Gets the Stones",24],[27,"The Price of Leaving",22],[28,"Nothing Down",22],[29,"No Scruples",23],[30,"Again",23],[31,"A Brother's Bruises",21],[32,"Which Brother",22],[33,"The Open Door",22],[34,"An Unequal Fight",22],[35,"In the Guards' Sight",22],[36,"What the Guards Saw",22],[37,"The Back Gate",21],[38,"Names in the Dark",23],[39,"The Bells of May",22],[40,"Twenty Chances",22],[41,"The Fifth Stone",22],[42,"Forty or Five Hundred",21],[43,"A Witness of One",22],[44,"A Cup in Public",22],[45,"The Middleman",23],[46,"A Change in the Picture",22],[47,"The Deal That Died",23],[48,"The Prize He Refused",21],[49,"A Boy Without a Side",23],[50,"Before Sunrise",22],[51,"An Empty Seat",23],[52,"The Inspection",21],[53,"An Unwanted Honor",22],[54,"The Chairman's Toll",21],[55,"The Witnesses",24],[56,"The Sixth Rock Speaks",21],[57,"Three Answers",22],[58,"The Elder's Lesson",23],[59,"The Moon in the Well",23],[60,"Three Inches of Stone",22],[61,"A Bell in the Dark",22],[62,"A Little More Light",21],[63,"Two Gifts by Moonlight",21],[64,"What Hunger Costs",21],[65,"At the Bottom of the Pit",22],[66,"Against the Sun",24],[67,"A Map for a Life",22],[68,"The Heaviest Coal",21],[69,"A Line in the Records",23],[70,"A Meal for Two",22],[71,"The Weight of a Secret",23],[72,"The Price of Loyalty",21],[73,"Seven Minutes Away",24],[74,"The Missing Circles",23],[75,"The Price of Poison",22],[76,"One Finger’s Breadth",22],[77,"A Bag in the Woods",23],[78,"An Invisible Patron",22],[79,"The Sixth Gu",22],[80,"Eight Percent",23],[81,"The Last Name Called",22],[82,"Three Stages",23],[83,"Six Meters",22],[84,"Before the Blade",21],[85,"All Those Voices",22],[86,"An Offer in Public",21],[87,"What a Smile Conceals",22],[88,"A Box of Frozen Earth",22],[89,"An Invitation to Dinner",22],[90,"A Little Frost",22],[91,"We’re Worried About You",23],[92,"The Empty Room",22],[93,"Thirteen Squads",22],[94,"When His Grip Slipped",21],[95,"Just Trying to Help",21],[96,"For Their Sake",23],[97,"Three Judges",22],[98,"The Price of One Attempt",22],[99,"The Unwritten Ingredient",22],[100,"A Thinner Light",24],[101,"The Hidden Elder",29],[102,"Spring in Winter",23],[103,"Sixteen Ledgers",22],[104,"Name Your Price",22],[105,"A Perfect Defeat",21],[106,"Nine Leaves",21],[107,"The Morning Trade",24],[108,"Those Eyes",23],[109,"Early Arrivals",23],[110,"A Number on Paper",22],[111,"Twenty Stones",23],[112,"What He Could Sell",21],[113,"The Third Purchase",22],[114,"The Last Pillar",22],[115,"A Warning in the Dark",22],[116,"Eleven Percent",23],[117,"A River Asleep",23],[118,"A Servant and a Toad",24],[119,"The Last Man They Would Ask",22],[120,"When the Water Lifts",23],[121,"Four Cups",23],[122,"The First Snow",22],[123,"A Paid Absence",24],[124,"What a Leaf Is Worth",22],[125,"Three Blows",21],[126,"Two Leaves",23],[127,"Ten Points an Eye",23],[128,"The Price of Hearing",23],[129,"The Sound Behind the Door",23],[130,"The Last Patrol",23],[131,"The Heart That Hurt",22],[132,"A Better Opponent",23],[133,"No Witnesses",23],[134,"Into the Pack",22],[135,"The Price of Perfection",23],[136,"Where to Strike",23],[137,"One Tenth of Death",23],[138,"Who Is Chasing Whom",23],[139,"A Hundred Steps of Frost",22],[140,"The Fifth Man",22],[141,"The Rings Beneath His Skin",21],[142,"The Last Sense",22],[143,"Three Handfuls",22],[144,"What a Tree Leaves",23],[145,"What the Hero Gets",23],[146,"The Next Word Costs Two",23],[147,"The Cost of a Vine",23],[148,"A Name on the List",23],[149,"Three at the Rear",23],[150,"The Fourth Wolf",23],[151,"A Step Into Darkness",23],[152,"A Trace of Black",23],[153,"Behind a Closed Door",21],[154,"A Reluctant Witness",22],[155,"Two Receipts",22],[156,"The Wound That Made No Sense",23],[157,"What Travels Well",23],[158,"A Different Kind of Visit",21],[159,"The Western Wall",23],[160,"A Roomful of Applause",21],[161,"Willing Hands",23],[162,"Behind the Crystal",22],[163,"The Cost of a Spring",23],[164,"Five Blades",23],[165,"A Debt in Red",23],[166,"One Arm Is Enough",21],[167,"A Fourth Crown",22],[168,"The Clever Beast",23],[169,"Something Worth Seeing",22],[170,"The Man in the Mask",22],[171,"An Honest Coward",22],[172,"The Empty Seat",22],[173,"The Great Immortal",23],[174,"Three Missing Toes",23],[175,"The Wrong Twin",23],[176,"The Price of Duty",23],[177,"The Fifth Stone",22],[178,"The Color of Ink",24],[179,"Who Wrote the Record",24],[180,"Play It Again",22],[181,"A Better Explanation",23],[182,"Beneath the Spring",22],[183,"Red Soil",22],[184,"Without Remorse",23],[185,"The Man in the Coffin",23],[186,"The Cicada Will Not Come",22],[187,"The Fare Upstream",22],[188,"The Monk's Way Out",22],[189,"A Hundred Against One",21],[190,"The Third Clash",22],[191,"A Sky of Wings",23],[192,"The Righteous Twin Cranes",23],[193,"The Investigator's Last Move",24],[194,"No Way Back In",24],[195,"One Last Sight",21],[196,"Against the Current",22],[197,"A Step to the Right",22],[198,"A Hundred Lives",23],[199,"Two Roads off the Mountain",30],[200,"The Yellow Dragon River",23],[201,"The Price of a Loan",16],[202,"The River Has Eyes",16],[203,"The Soft Underbelly",16],[204,"The White Patch",16],[205,"A Bed in the Treetops",16],[206,"A Quarter of an Hour",16],[207,"A Hunter from the Sky",16],[208,"On the Far Bank",16],[209,"Someone Ahead",16],[210,"Two People Listening",16],[211,"Each Their Own Road",16],[212,"Lunch Before the Hunt",16],[213,"Five Pits",16],[214,"The Last Light",16],[215,"The Young Master of Gu Yue",16],[216,"Within Twenty Steps",16],[217,"An Obvious Weakness",16],[218,"A Favor for Bai Lian",16],[219,"A Road Paid in Blood",16],[220,"The Last of Nine",16],[221,"The Shortest Spine",16],[222,"Three Bows",16],[223,"The Laughing Room",16],[224,"A Knock on the Teeth",16],[225,"The Children’s Luck",16],[226,"Two Hands, One Heart",16],[227,"Below the Ledge",16],[228,"The One Who Stayed",16],[229,"A Bed for the Night",16],[230,"Three Parts in Five",16],[231,"One More Tenth",16],[232,"Iron by Night",16],[233,"A Price Nobody Pays",16],[234,"A Thousand Stones for a Tip",16],[235,"The Last Name",16],[236,"One Bun Left",16],[237,"The Price of Supper",16],[238,"For Safekeeping",16],[239,"Prisoners by Request",16],[240,"The Toll Table",16],[241,"The Third Match",16],[242,"A Share of the Profits",16],[243,"Three Acres",16],[244,"The Last Thousand",16],[245,"While the Wolves Fed",16],[246,"Dust on the Axle",16],[247,"Feathers in the Rainforest",16],[248,"Fifty Steps",16],[249,"Everything She Had",16],[250,"His Word",17]],[{"first":1,"last":200,"name":"Panel Edition 2","ext":"webp","pages":4559,"root":"https://raw.githubusercontent.com/Condufunder/Condu-Extensions/a23af153fb66f9a10ea89676775c4e7df812e13c/ConduManhwa/panels/"},{"first":201,"last":250,"name":"Panel Edition 4","ext":"jpg","pages":801,"root":"https://raw.githubusercontent.com/Condufunder/Condu-Extensions/9d0cd1a9416bd9a42db88d7cc07acdd61d40509a/ConduManhwa/panels/"}])

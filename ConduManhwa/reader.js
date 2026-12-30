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
})(/*REPO*/,/*CHAPTERS*/,/*EDITIONS*/)

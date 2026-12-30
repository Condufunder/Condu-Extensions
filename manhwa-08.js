// SPDX-License-Identifier: GPL-3.0-only
// Embedded after the self-contained Condu manhwa catalog by build-08.mjs.
// Paperback 0.8 takes string IDs and expects objects produced by App.
const comic = source.ConduManhwa

function card(item) {
  return App.createPartialSourceManga({
    mangaId: item.mangaId, title: item.title, image: item.imageUrl, subtitle: item.subtitle
  })
}

class ConduManhwaLegacy {
  constructor(cheerio) {
    this.cheerio = cheerio
    this.requestManager = App.createRequestManager({requestsPerSecond: 6, requestTimeout: 30000})
  }

  async getHomePageSections(callback) {
    const result = await comic.getDiscoverSectionItems({id: 'books'})
    callback(App.createHomeSection({
      id: 'books', title: 'Start here', type: 'singleRowLarge',
      items: result.items.map(card), containsMoreItems: false
    }))
  }

  async getSearchResults(query, metadata) {
    const result = await comic.getSearchResults(query, metadata)
    return App.createPagedResults({results: result.items.map(card)})
  }

  searchRequest(query, metadata) { return this.getSearchResults(query, metadata) }
  async getSearchTags() { return [] }
  async getTags() { return this.getSearchTags() }
  async supportsTagExclusion() { return false }
  async getViewMoreItems() { return App.createPagedResults({results: []}) }
  getMangaShareUrl() { return ConduManhwaLegacyInfo.websiteBaseURL + '/' }
  async getMangaShareUrlAsync() { return this.getMangaShareUrl() }

  async getMangaDetails(mangaId) {
    const {mangaInfo: book} = await comic.getMangaDetails(mangaId)
    return App.createSourceManga({
      id: mangaId,
      mangaInfo: App.createMangaInfo({
        titles: [book.primaryTitle, ...book.secondaryTitles],
        image: book.thumbnailUrl,
        desc: book.synopsis,
        author: book.author,
        status: 'Unknown',
        hentai: false
      })
    })
  }

  async getChapters(mangaId) {
    const chapters = await comic.getChapters({mangaId, mangaInfo: {}})
    return chapters.map(ch => App.createChapter({
      id: ch.chapterId, name: ch.title, chapNum: ch.chapNum,
      langCode: ch.langCode, sortingIndex: ch.sortingIndex
    }))
  }

  async getChapterDetails(mangaId, chapterId) {
    const {id, pages} = await comic.getChapterDetails({sourceManga: {mangaId}, chapterId})
    return App.createChapterDetails({id, mangaId, pages})
  }
}

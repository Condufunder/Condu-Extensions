// SPDX-License-Identifier: GPL-3.0-only
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const { runInNewContext } = require('node:vm')

const read = file => readFileSync(join(__dirname, file))
const manifest = JSON.parse(read('0.8/versioning.json'))
const [entry] = manifest.sources
const base = '0.8/' + entry.id
const url = 'https://condufunder.github.io/Condu-Extensions/0.8'
const id = 'reverend-insanity'
const native = {}
runInNewContext(read('ConduManhwa/index.js').toString(), native)
const current = native.source.ConduManhwa

// A minimal 0.8 host with no access to HTTP, the filesystem or 0.9 globals.
function host() {
  const App = {}
  for (const [kind, fields] of Object.entries({
    RequestManager: ['requestsPerSecond', 'requestTimeout'],
    HomeSection: ['id','title','type','items','containsMoreItems'],
    PartialSourceManga: ['mangaId','title','image'],
    PagedResults: ['results'],
    MangaInfo: ['titles','image','desc'],
    SourceManga: ['id','mangaInfo'],
    Chapter: ['id','chapNum','name','langCode','sortingIndex'],
    ChapterDetails: ['id','mangaId','pages']
  })) {
    App['create' + kind] = value => {
      for (const field of fields) assert.ok(value[field] != null, kind + '.' + field)
      return Object.freeze({...value, factory: kind})
    }
  }
  const ctx = {App}
  runInNewContext(read(base + '/source.js').toString(), ctx)
  assert.equal(ctx.source, undefined)
  return {info:ctx.Sources[entry.id + 'Info'], source:new ctx.Sources[entry.id]({})}
}

test('0.8 has its own install URL, source ID, icon and metadata', () => {
  const {info,source} = host()
  const currentInfo = JSON.parse(read('ConduManhwa/info.json'))
  assert.equal(manifest.sources.length, 1)
  assert.equal(manifest.builtWith.types, '0.8.7')
  assert.equal(entry.id, 'ConduManhwaLegacy')
  assert.equal(entry.version, '1.4.0')
  assert.ok(!JSON.parse(read('versioning.json')).sources.some(s => s.id === entry.id))
  for (const key of ['name','version','icon','contentRating']) {
    assert.equal(info[key], currentInfo[key])
    assert.equal(entry[key], info[key])
  }
  assert.equal(info.intents, 5)
  assert.equal(entry.intents, info.intents)
  assert.equal(entry.websiteBaseURL, url)
  assert.equal(source.getMangaShareUrl(id), url + '/')
  assert.deepEqual(read(base + '/includes/' + entry.icon), read('ConduManhwa/static/icon.png'))
  const html = read('0.8/index.html').toString()
  const deepLink = new URL(html.match(/href="(paperback:\/\/addRepo[^"]+)"/)[1].replace('&amp;', '&'))
  assert.equal(deepLink.searchParams.get('url'), url)
  assert.equal(deepLink.searchParams.get('displayName'), 'Condu’s Extensions')
  assert.ok(html.includes('Chapters 1–250'))
  assert.ok(html.includes('Ch. 201 · The Price of a Loan'))
  assert.ok(html.includes('<code id="url">' + url + '</code>'))
  assert.ok(read('index.html').toString().includes('href="0.8/"'))
})

test('0.8 Discover, search, aliases and details lead to the same title', async () => {
  const {source} = host()
  const sections = []
  await source.getHomePageSections(item => sections.push(item))
  assert.equal(sections.length, 1)
  const [section] = sections
  assert.equal(section.factory, 'HomeSection')
  assert.equal(section.type, 'singleRowLarge')
  assert.equal(section.containsMoreItems, false)
  assert.equal(section.items.length, 1)
  const [card] = section.items
  assert.equal(card.factory, 'PartialSourceManga')
  assert.equal(card.mangaId, id)
  assert.equal(card.title, 'Reverend Insanity')
  const book = await source.getMangaDetails(id)
  assert.equal(book.factory, 'SourceManga')
  assert.equal(book.id, id)
  assert.equal(book.mangaInfo.factory, 'MangaInfo')
  assert.equal(book.mangaInfo.titles[0], card.title)
  assert.equal(book.mangaInfo.image, card.image)
  assert.equal(card.image, (await current.getMangaDetails(id)).mangaInfo.thumbnailUrl)
  assert.match(book.mangaInfo.desc, /Panel Edition 2/)
  for (const title of ['', card.title, 'MASTER OF GU', 'Fang  Yuan', '蛊真人', 'Panel Edition 2', 'Panel Edition 4']) {
    const page = await source.getSearchResults({title})
    assert.equal(page.factory, 'PagedResults')
    assert.equal(page.results.length, 1)
    assert.deepEqual(page.results[0], card)
    assert.equal(page.metadata, undefined)
  }
  assert.equal((await source.searchRequest({title:'Gu Daoist Master'})).results.length, 1)
  assert.equal((await source.getSearchResults({title:'wrong comic'})).results.length, 0)
  assert.equal((await source.getSearchResults({}, {page:2})).results.length, 0)
})

test('0.8 includes all 250 chapters from No Regrets and all 5,360 pages in order', async () => {
  const {source} = host()
  const list = await source.getChapters(id)
  const chapters = await current.getChapters(await current.getMangaDetails(id))
  const catalog = JSON.parse(read('ConduManhwa/chapters.json'))
  assert.equal(list.length, 250)
  assert.equal(list[0].name, 'No Regrets')
  assert.equal(list[199].name, 'The Yellow Dragon River')
  assert.equal(list[200].name, 'The Price of a Loan')
  assert.equal(list[249].name, 'His Word')
  const seen = new Set()
  for (const [i,ch] of list.entries()) {
    const [n,title,count] = catalog[i]
    const number = String(i + 1).padStart(3,'0')
    assert.equal(ch.factory, 'Chapter')
    assert.equal(ch.id, 'ri-' + number)
    assert.equal(ch.id, chapters[i].chapterId)
    assert.equal(ch.chapNum, i + 1)
    assert.equal(ch.chapNum, n)
    assert.equal(ch.sortingIndex, n)
    assert.equal(ch.name, title)
    assert.equal(ch.langCode, 'en')
    const details = await source.getChapterDetails(id,ch.id)
    const original = await current.getChapterDetails(chapters[i])
    assert.equal(details.factory, 'ChapterDetails')
    assert.equal(details.mangaId, id)
    assert.equal(details.id, ch.id)
    assert.equal(details.pages.length, count)
    if (n === 1) assert.equal(count, 24)
    if (n === 200) assert.equal(count, 23)
    if (n >= 201) assert.equal(count, n === 250 ? 17 : 16)
    assert.deepEqual(Array.from(details.pages), Array.from(original.pages))
    for (const [j,page] of details.pages.entries()) {
      assert.match(page, /^https:\/\/raw\.githubusercontent\.com\/Condufunder\/Condu-Extensions\/[a-f0-9]{40}\/ConduManhwa\/panels\//)
      assert.ok(page.endsWith('/' + number + '/' + String(j + 1).padStart(2,'0') + (n <= 200 ? '.webp' : '.jpg')))
      assert.ok(!seen.has(page))
      seen.add(page)
    }
  }
  assert.equal(seen.size, 5360)
})

test('0.8 rejects foreign IDs and missing chapters', async () => {
  const {source} = host()
  await assert.rejects(source.getMangaDetails('foreign'), /Condu manhwa/)
  await assert.rejects(source.getChapters('foreign'), /Condu manhwa/)
  await assert.rejects(source.getChapterDetails('foreign','ri-001'), /Condu manhwa/)
  await assert.rejects(source.getChapterDetails(id,'ri-251'), /Unknown chapter/)
})

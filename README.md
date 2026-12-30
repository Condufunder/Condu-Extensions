# Condu’s Extensions

[Add to Paperback 0.9](https://condufunder.github.io/Condu-Extensions/) · [Condu manhwa for Paperback 0.8](https://condufunder.github.io/Condu-Extensions/0.8/) · [Manifest](versioning.json) · [License](LICENSE)

This repository includes three Paperback 0.9 extensions, **Condu manhwa**, **ComixTo Plus** and **Ranobes Reader**. Open the installer in Safari, add the repository, then tap **Get** for each source you want. For manual setup use **Settings → Extensions → + → Source Repository** with this base URL.

```
https://condufunder.github.io/Condu-Extensions
```

## Paperback 0.8

[Open the 0.8 installer in Safari](https://condufunder.github.io/Condu-Extensions/0.8/) and tap **Add to Paperback**. For manual setup, add the following source repository in **Settings → Extensions**.

```
https://condufunder.github.io/Condu-Extensions/0.8
```

Under **Condu’s Extensions**, tap **Get** or **Update** for **Condu manhwa**. Open **Discover → Condu manhwa → Reverend Insanity** and select **Ch. 1 · No Regrets**. Use vertical scrolling for the continuous artwork.

The 0.8 repository contains only Condu manhwa. Both versions share the same 250 chapters and images. The 0.8 source ID is `ConduManhwaLegacy` so each version gets its own updates. Paperback may keep progress and downloads separate.

## Migrating

Look for **Condu’s Extensions** with **Condu manhwa 1.4.0**, **Ranobes Reader 2.0.1** and **ComixTo Plus 2.2.5**. Paperback can keep showing the old repository headings until you remove those repository entries. The 0.8 repositories remain available separately. Keep your library, backups and downloads while confirming the new sources work. Refresh a title’s chapters and use Add Source to rematch it if needed. Existing source IDs are retained. The app may store preferences, downloads and reading progress separately by version or repository. Reading position inside a chapter can change with the reading format.

## Condu manhwa

**Reverend Insanity** is an unofficial vertical comic adaptation of Gu Zhen Ren’s novel. Version 1.4.0 adds 50 English chapters on Paperback 0.8 and 0.9. The series now has 250 chapters with 5,360 images at their original 1,080-pixel width.

**Continue reading** by tapping **Update** beside **Condu manhwa** under **Condu’s Extensions**. Open the existing series, choose **Refresh Chapters**, then select **Ch. 201 · The Price of a Loan**. The new volume ends at **Ch. 250 · His Word**. Chapters 1–200 keep their chapter IDs, titles, page order and image URLs.

**New readers** can search for *Reverend Insanity* in Condu manhwa and choose **Ch. 1 · No Regrets**. Paperback 0.9 also has a **Start here** shortcut on the source’s Home tab. Use vertical scrolling for continuous panels. The ComixTo Plus edition has its own chapter list and reading history.

| Chapters | Download | Pages in Paperback | Image files |
| --- | --- | --- | --- |
| 1–200 | [Panel Edition 2](https://github.com/Condufunder/Condu-Extensions/releases/tag/condu-manhwa-v1.3.0) | 4,559 | [WebP](https://github.com/Condufunder/Condu-Extensions/tree/a23af153fb66f9a10ea89676775c4e7df812e13c/ConduManhwa/panels) |
| 201–250 | [Panel Edition 4](https://github.com/Condufunder/Condu-Extensions/releases/tag/condu-manhwa-v1.4.0) | 801 | [JPEG](https://github.com/Condufunder/Condu-Extensions/tree/9d0cd1a9416bd9a42db88d7cc07acdd61d40509a/ConduManhwa/panels) |

The extension includes the chapter list. Paperback loads the cover from GitHub Pages and each image from a fixed revision of this repository on raw.githubusercontent.com. GitHub receives the requested paths and ordinary connection information. The extension adds no login, tracking or analytics. Download chapters inside Paperback to read offline.

Both ZIPs contain only numbered images. The manual import workflow checks the new archive’s checksum, file order and final Git revision before creating a separate image branch. Earlier archives are available for the [first Panel Edition](https://github.com/Condufunder/Condu-Extensions/releases/tag/condu-manhwa-v1.2.0), the [Sequential Edition](https://github.com/Condufunder/Condu-Extensions/releases/tag/condu-manhwa-v1.1.0) and the [original edition](https://github.com/Condufunder/Condu-Extensions/releases/tag/condu-manhwa-v1.0.0).

For local image checks, extract either or both archives. Set `CONDU_PANEL_DIR` to the folder containing `001` through `200` and `CONDU_PANEL4_DIR` to the folder containing `201` through `250` when running `node --test test.cjs test-08.cjs`. Each variable enables checks for that volume. The software license covers code. The comic and artwork retain their respective rights.

## ComixTo Plus

### For You

Find **For You** just below **Popular** on the ComixTo Plus Home tab. To personalize it, open **Settings → Extensions → ComixTo Plus → For You**. Choose **Favorite Genres** or tap a title in **Recently opened** or **Suggested titles**. You can also rate a series in **Series Preferences**.

| Choice | What changes in For You |
| --- | --- |
| Seen | Hides the title without voting for or against similar stories. |
| Liked | Hides the title and moves similar picks up. |
| Not interested | Hides the title and moves similar picks down. |
| Unseen | Clears the rating and makes the title eligible again. |

Refresh Home after you rate a title. For older choices, open **Hidden Titles**, tap the title and choose **Unseen**. Feedback is saved by Comix ID until you undo it or clear extension data. Renaming a series keeps your choice. Your library, reading progress, search results and other Home rows are unaffected.

The extension ranks each page of Comix’s weekly popular list on your device. It uses favorite genres, ratings and a smaller signal from recent ComixTo Plus titles. It matches available tags, creators, formats and themes from titles and descriptions. Automatic title refreshes can count as recent. You can turn off **Use Recently Opened Titles** or **Show For You**. Opening a title never marks it seen.

Comix receives normal catalog requests. Ratings, favorite genres and the list of up to 84 recent suggestions stay in Paperback’s extension storage. The recommender does not request access to your full Paperback library.

### Home and search

**Popular** shows the last 30 days by views. **Latest Updates** lists new chapters. **Recently Added** lists new series. Tap a row to see more. Search uses **Best Match** when you type a title. You can also change the sort order, set minimum and maximum chapter counts or paste a Comix title link.

### Alternate names and preferred title

Open a series, expand **About** and look for **Alternate titles**. These names come from Comix. You can hide the list with **Show Alternate Titles**. If Comix provides no other names, the list stays hidden.

To rename a series, open **ComixTo Plus → Series Preferences → your series**. Pick **Preferred Title** or type a **Custom title**. Choose **Comix default** to undo it. Reopen the series to see the name on fresh Home, Search and detail results. Existing library entries may keep cached text or use another primary source. The extension keeps the same series and chapter IDs.

### Translate to English

1. Turn on **Translate in About** in ComixTo Plus settings. It starts off.
2. Open the series again, expand **About** and tap the **Translate to English** card. The preview is for reading the description. Go back to the original series for chapters and bookmarks.
3. On builds without the card, use **Series Preferences → your series → Translate to English**. Use **Source language** there if detection misses the language, especially for languages using the Latin alphabet.

A successful translation appears above the original text the next time Paperback requests the series details. A translated title is a machine suggestion and may differ from the published English title. You can select it in **Preferred Title**. A romanized title without a native name may need a custom title.

The extension asks [MyMemory](https://mymemory.translated.net/doc/spec.php) for English text when the translation preview is requested or you press the settings button. It sends the source description and a source title where available, paragraph by paragraph. The service receives ordinary network information such as your IP address. It has [usage limits](https://mymemory.translated.net/doc/usagelimits.php). If a translation fails or is too long, the original stays available. This feature does not translate chapter images.

With translation enabled, up to 16 recent descriptions and translations are kept locally. **Clear Translation History** or turning off translation clears this extension cache. Preferred names and group choices remain. Paperback may separately cache details you have already opened.

### A title starts too late or shows zero chapters

Update **ComixTo Plus** under **Condu’s Extensions**. Open the title, tap **…** beside **Chapters**, then tap **Refresh Chapters**. You can keep the same library entry and group choices.

Version 2.2.1 retries a blank first page, accepts compact chapter links and checks the title ID, release ID and displayed range. If the chapter panel still has no links, the extension can try the original source’s chapter reader. Each newly listed chapter carries its verified path so opening it after a restart can skip an extra list fetch.

In 2.2.5 the first web view saves the latest page and uses Comix’s oldest-first sort or Last button to get the opening chapters before filling the middle. Refreshing a previous list that stopped early checks the opening again. Select **Chapter 1** directly if **Read** still shows a later chapter. Some series have a prologue numbered 0.

In ComixTo Plus, open **Source Settings → Settings → Chapter lists → Last list**. **Ch. 1 included** means the last list returned to Paperback contained that chapter. **Ch. 1 filtered** means you can change **Group filter** to **Off** and refresh the title. The status is local, contains no title or URL, and may change when another series refreshes. **Last page request** reports image loading separately.

**Partial list** means some releases are still missing. Use **Refresh Chapters** to continue from the saved position, especially before reading past a gap. Each pass normally adds up to 480 releases, fewer on a slow connection. Several groups may share a chapter number. As more releases arrive, your preferred group can replace a fallback. **Saved list** means the extension is showing a previous copy. **Alternate list** means the original reader found links but could not confirm the total.

The extension keeps up to six recent lists and 20,000 release records in local storage. It reuses a saved position for up to six hours. **Clear saved chapter lists** in ComixTo Plus settings restarts indexing on the next refresh. It keeps library entries, downloads, group preferences and ratings.

If Comix asks for verification, use **Open Comix** below. If the error says **429**, wait a few minutes before refreshing. If the site itself lists no chapters, check whether you chose the intended edition.

### The reader stays on Starting

**Saved list** means your device has links to the chapters. Paperback still needs the image links for the selected upload. The extension uses the saved link when possible and shares simultaneous requests for the same upload. It waits up to 20 seconds for page links. Image downloads can take longer.

The reader first checks the page list returned by Comix. If that list is missing, the extension uses the site's numbered page controls in the same web view. It checks the page count and order so a handful of visible images won’t be mistaken for the whole chapter.

Close the reader and reopen the chapter from its chapter list. If it stalls, go to **Settings → Extensions → ComixTo Plus**. Under **Source Settings**, tap **Settings**, then check **Reader → Last page request**.

- **Looking up chapter** means Paperback needs the link for that upload. If it times out, refresh chapters once.
- **Waiting for page links** means the reader has the chapter link and is waiting for Comix.
- **Empty web view** means Paperback returned no usable result. **Reader did not appear** means the page opened without the expected reader. **No numbered pages** means the reader appeared without its page list.
- **Incomplete** shows how many page links the reader found out of the number expected. Use **Open failed chapter in Comix** if available to check that upload. Complete any verification the site requests.
- A **page link count** means the extension received the list of images. If images stay blank, try **Series Preferences → [series name] → Show All Versions**, refresh chapters and choose another upload.

Only the latest status is kept locally. After a failure the extension can retain the series and upload IDs with that status, so it can find the exact link in your saved chapter list. The next request, including a preload, replaces the status. **Clear saved chapter lists** also clears it. No page links or images are saved in this diagnostic.

### Website verification

Open **ComixTo Plus → Website verification → Open Comix** in the source settings. Complete any check inside Paperback. Wait for the site to appear, tap **Done**, then reopen the series and refresh chapters. When Paperback presents a verification banner on a particular page, use it to complete that page’s check.

The **Verification cookie** row reports what Paperback currently holds. **Saved** means a cookie with an expiry is present. **Session only** means this cookie can disappear when the extension restarts. **None** can be normal when the site has not requested verification. A saved cookie does not guarantee the site will accept it. The site controls when to ask again. If a check keeps looping, **Forget verification** removes the saved check from this extension. Use **Open Comix** again afterwards.

The extension keeps an earlier verification when a WebView closes without a replacement. It uses Paperback’s cookie storage and the original expiry. The settings screen never displays the cookie value. While loading chapters, the extension checks for progress every 45 seconds and stops if an entire interval passes without progress.

### Translation groups

Open a series or refresh its chapters. In the extension settings, open **Series Preferences**, select the title, then choose up to three groups. Refresh chapters after changes. The list remembers 24 recent series. Opening a title again restores access to its saved rule.

1. The first available per-series preference wins for each chapter.
2. **Global Priority** can add groups in order, for example `First Team > Backup Team > Ungrouped`.
3. **Follow Last Read Scanlator** uses the group of the last successfully loaded chapter for that title and language. Preloading and downloads can also count as loads.
4. Other credited releases precede uncredited ones. A consistent ID breaks ties. The extension uses your preferences to choose quality.

**One Version Only** is on by default. Decimal chapters and languages stay separate. **Match Missing Volumes** merges a chapter missing its volume with a single known volume. Multiple explicit volumes remain distinct. Turn off **One Version Only** to compare teams. **Remove Duplicate Chapters** then keeps one release per group. **Show All Versions** overrides both for one series. The optional group filter always applies before ranking.

## Ranobes Reader

### When Paperback opens text in the comic reader

1. Update **Ranobes Reader** under **Condu’s Extensions**. In its settings choose **Reading format → Text**.
2. Close the existing reader, search for the book again in Ranobes Reader, and open the result with **Text** in the subtitle. An older entry in History or the library might still use the comic reader.
3. Check the chapter and reading position before saving the new entry. Keep existing entries and downloads until you are happy with the new one.

Starting in 2.0.1, each format gets separate title and chapter IDs. Changing the default affects new Search and Discover results. Previously saved entries can still use their original reader. The title page also links to the other format on builds that display related titles. Paperback may track progress and downloads separately for each format.

### Reader controls

Search for **Reader Preview** or open **Try the reader** to test an original sample. Appearance settings apply to newly opened chapters. Previously downloaded chapters may retain the old appearance.

- **Text** is the default. It returns XHTML to the native novel reader with emphasis, paragraph formatting and optional colors. Disable **Apply style to text** to use Paperback’s styling. Some app themes can override supplied CSS.
- **Images** produces PNG pages on the device. This gives the two background and text colors fixed pixel values. It trades selectable text for predictable layout and uses more storage. It needs access to the static template on GitHub Pages while first loading pages.
- Shared choices include **Green**, **Dark Green**, **Dark Blue**, **Dark AMOLED**, custom six-digit hex colors, serif or sans serif, sizes 14–24 and three line spacings. Text uses system fonts. Images uses Noto fonts. Rare symbols may be replaced and illustrations use their alternative text when available.
- **Latest Updates** uses the chapter update feed. **Most Popular** ranks by total views. Searches with a title or filters sort by chapter update time in batches of at most five result pages. Other native search filters and sorts are available.
- Large books use the first, second and last index pages to compute reading order, then fetch the required middle pages on demand. The displayed number can be an ordinal until the page loads, particularly for prologues and extras. Refresh the list if the site changes during loading.
- If Ranobes needs verification, open **Open ranobes.net** in source settings and complete the site’s check there.

## Data use

The sources contact their respective websites for catalogs, chapters, images and normal browsing. There is no added analytics or diagnostic upload. Preferences, recent series names and groups, site sessions and the recent Ranobes index stay in Paperback’s extension storage. The optional MyMemory requests described above omit Comix cookies, custom names, reading progress and chapter data. Images saves up to eight chapter layouts including text locally, then replaces each static template with a locally rendered PNG in the 0.9 response hook. GitHub Pages receives a slot, random token and page number in the template request, along with ordinary connection metadata such as IP and time. No novel text or title is included in that request. **Clear page and list cache** removes those layouts and the index. Paperback handles its own downloads and reading history.

## Build and verification

Use Node 22 or newer. Run `node build.mjs` and `node --test test.cjs test-08.cjs` for both versions. The 0.9 tests need `pngjs` version 7, available with `npm install --no-save --package-lock=false pngjs@7`. The builder verifies pinned distributions before packaging. For an offline build provide a directory with the three pinned files named `comix.js`, `ranobes.js` and `renderer.js` as its first argument. Tests run the installable bundles with a simulated 0.9 bridge, synthetic site responses and PNG decoding. No user data or downloaded novels are included. Live websites and iPhone rendering require separate checks.

To rebuild only 0.8 offline, run `node build-08.mjs` and `node --test test-08.cjs`. The builder wraps the checked-in 0.9 catalog with `manhwa-08.js`. The tests simulate the Paperback 0.8 factories and compare each chapter and page URL with 0.9.

## Credits

The combined adaptations are GPL-3.0-only. The original sources retain their respective licenses.

- [Comix 1.4.62.2 by Nicartjay and keiyoushi](https://github.com/Nicartjay/PaperbackExt/tree/6dc24e3aeb92ed5a0751e9550f9cb62027cc4b59/src/Comix) supplies the 0.9 browsing and reading implementation. See [the MIT notice](ComixToPlus/NOTICE.txt). Plus adds chapter metadata, translation selection, settings and ID mapping adapted from [ComixTo Plus 1.0.1](https://github.com/Condufunder/ComixTo-Plus/tree/4bc40dba1080d735c4d0abf10dbce3eae9a12a27).
- [Ranobes 1.0.0-alpha.72 by Inkdex and Popmango](https://github.com/PoppingMangoSources/general-extensions-mangago/tree/ffc30b9fc037238cd2df856763dd1aace418cdbb/src/Ranobes) supplies the 0.9 session handling, search, metadata and native novel foundation, GPL-3.0-or-later. This version extends it with a new chapter index, discovery, clean XHTML, settings, themes and image mode.
- [Ranobes Reader 1.1.1](https://github.com/Condufunder/Ranobes-Reader/tree/539f396e36691fec613623c586d4f42f421d4208) supplies the position index and image renderer. See [font and compression notices](RanobesReader/NOTICES.txt).

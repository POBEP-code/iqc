import type {Photo} from './wiki';

/**
 * Per-article photo selection (editorial control).
 *
 * By default every article shows photos taken from the article itself (Wikimedia Commons, free licences only):
 * one before the text and one after it. Nothing else is ever added automatically.
 *
 * To give a specific article its own photos (for example a Nigerian/African theme or a particular photo style),
 * add an entry here. Key format: "<lang>:<exact article title>", lang is "uk" or "pcm".
 * When an entry exists, ONLY its photos are used for that article (start before the text, end after it).
 * Leave `start` or `end` out to show nothing at that position.
 *
 * Every photo needs: url (direct image link), w/h (real pixel size), credit (author), license (e.g. "CC BY-SA 4.0")
 * and page (link to the file description page, e.g. on commons.wikimedia.org). Use only photos whose licence
 * allows reuse, and only people who appear in a photo with a free licence.
 *
 * Example:
 * "pcm:Lagos": {
 *   start: {url:"https://upload.wikimedia.org/…jpg", w:900, h:600, credit:"Author", license:"CC BY-SA 4.0", page:"https://commons.wikimedia.org/wiki/File:…"},
 *   end:   {url:"https://upload.wikimedia.org/…jpg", w:900, h:600, credit:"Author", license:"CC BY-SA 4.0", page:"https://commons.wikimedia.org/wiki/File:…"},
 * },
 */
export const PHOTO_OVERRIDES:Record<string,{start?:Photo;end?:Photo}>={};

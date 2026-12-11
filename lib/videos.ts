/**
 * Short-video feed sources.
 *
 * Videos are shown ONLY through TikTok's official embed player (https://developers.tiktok.com/doc/embed-player).
 * Nothing is downloaded, copied or re-hosted; every video plays from tiktok.com and links back to the original.
 *
 * TikTok offers no free official way to list all videos of an account, so the feed is built from official video
 * links. Add a link to VIDEO_URLS below (full form: https://www.tiktok.com/@author/video/1234567890123456789),
 * or add it in the app with the "+" button (stored on that device only).
 * Only the three authors in AUTHORS are accepted.
 */
export const AUTHORS=['silneechemkazhetsya','ed198289','inner.commpass'] as const;
export interface Video{id:string;author:string;url:string}
export function parseVideo(raw:string):Video|null{
 const m=raw.trim().match(/tiktok\.com\/@([\w.]+)\/video\/(\d{8,25})/i);
 if(!m)return null;
 const author=AUTHORS.find(a=>a===m[1].toLowerCase());
 if(!author)return null;
 return{id:m[2],author,url:`https://www.tiktok.com/@${author}/video/${m[2]}`};
}
/** Official links added by the site owner (none are invented — add real ones here). */
export const VIDEO_URLS:string[]=[];
export const CONFIGURED:Video[]=VIDEO_URLS.map(parseVideo).filter((v):v is Video=>!!v);

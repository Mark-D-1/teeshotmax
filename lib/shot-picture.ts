import { getMainVideo } from "@/lib/shot-reel";
import { SWINGS_CACHE_KEY, getUserId } from "@/lib/storage";
import { pickListPosterUrl } from "@/lib/shotsUi";
import { readSavedSwings } from "@/lib/swings-cache";
import { thumb } from "@/lib/thumb";

/**
 * While a shot opens, its page shows the shot's own picture instead of a loading screen. The picture comes from the
 * swings list saved on this device, as the CSS variable `--shot-pic`; a shot that is not in it gets a plain backdrop.
 * The small copy is the one the list just showed, so it is there at once; the sharper one covers it when it arrives.
 */
export function showShotPicture(shotId: string) {
  const style = document.documentElement.style;
  const uid = getUserId();
  const shot = uid ? readSavedSwings(uid)?.find((s) => s.shotId === shotId) : undefined;
  const list = shot && pickListPosterUrl(shot);
  const main = shot && (getMainVideo(shot)?.posterUrl || list);
  if (!main) {
    style.removeProperty("--shot-pic");
    return;
  }
  const layers = [thumb(main, 640), ...(list && list === main ? [thumb(list, 192)] : [])];
  style.setProperty("--shot-pic", layers.map((u) => `url(${JSON.stringify(u)})`).join(","));
}

/** The same for a page opened by its address: runs as the HTML arrives, before the app itself has downloaded. */
export function shotPictureBootstrap(shotId: string): string {
  const id = JSON.stringify(shotId).replace(/</g, "\\u003c");
  return `(function(){try{
var saved=JSON.parse(localStorage.getItem(${JSON.stringify(SWINGS_CACHE_KEY)})||'null');
if(!saved||saved.uid!==localStorage.getItem('userId')||!(Date.now()-saved.savedAt<108e5))return;
var shot=saved.shots.find(function(s){return s.shotId===${id};});
var items=shot&&shot.mediaItems||[];
var of=function(k){return items.find(function(m){return String(m.mediaKind||'').toLowerCase()===k&&m.mediaUrl;});};
var pic=(of('shot_reel')&&of('shot_reel_thumbnail'))||of('launch_thumbnail')||of('hole_thumbnail');
if(pic&&pic.mediaUrl.indexOf('https://')===0)document.documentElement.style.setProperty('--shot-pic','url('+JSON.stringify('/_next/image?url='+encodeURIComponent(pic.mediaUrl)+'&w=640&q=60')+'),url('+JSON.stringify(pic.mediaUrl)+')');
}catch(e){}})();`;
}

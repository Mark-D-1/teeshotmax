import { api, type Shot } from "@/lib/api";

export type EarlyAd = {
  impressionId: string;
  mediaUrl: string;
  posterUrl?: string | null;
  advertiserName?: string | null;
  clickUrl?: string | null;
  skipAfterSeconds?: number | null;
};

type EarlyShot = {
  path: string;
  created: number;
  promise: Promise<Shot>;
  ad?: Promise<EarlyAd | null>;
};

type EarlyWindow = Window & { __teeshotEarlyShot?: EarlyShot };

let current: {
  uid: string;
  shotId: string;
  promise: Promise<Shot>;
  ad?: Promise<EarlyAd | null>;
} | null = null;
let releaseTimer: ReturnType<typeof setTimeout> | undefined;

const shotPath = (uid: string, shotId: string) =>
  `/api/shots/${encodeURIComponent(shotId)}?userId=${encodeURIComponent(uid)}&view=player`;

/** The player and the share control use the same initial response. */
export function getMobileShot(uid: string, shotId: string): Promise<Shot> {
  clearTimeout(releaseTimer);
  if (current && current.uid === uid && current.shotId === shotId) return current.promise;

  const w = window as EarlyWindow;
  const early = w.__teeshotEarlyShot;
  delete w.__teeshotEarlyShot;
  const usable = early?.path === shotPath(uid, shotId) && Date.now() - early.created < 15000;
  const promise = usable && early
    ? early.promise.catch(() => api.shots.get(uid, shotId))
    : api.shots.get(uid, shotId);
  const entry = { uid, shotId, promise, ad: usable ? early?.ad : undefined };
  current = entry;
  void promise.catch(() => {
    if (current === entry) current = null;
  });
  return promise;
}

export function releaseMobileShot() {
  clearTimeout(releaseTimer);
  releaseTimer = setTimeout(() => {
    current = null;
  }, 0);
}

export function takeEarlyAd(uid: string, shotId: string): Promise<EarlyAd | null> | undefined {
  if (!current || current.uid !== uid || current.shotId !== shotId) return undefined;
  const ad = current.ad;
  current.ad = undefined;
  return ad;
}

export function connectToMedia(url: string | null | undefined) {
  if (!url || typeof document === "undefined") return;
  try {
    const parsed = new URL(url, window.location.href);
    if (!/^https?:$/.test(parsed.protocol) || parsed.origin === window.location.origin) return;
    for (const rel of ["preconnect", "dns-prefetch"]) {
      const exists = Array.from(document.head.querySelectorAll<HTMLLinkElement>(`link[rel="${rel}"]`))
        .some((link) => link.href === parsed.origin + "/");
      if (exists) continue;
      const link = document.createElement("link");
      link.rel = rel;
      link.href = parsed.origin;
      document.head.appendChild(link);
    }
  } catch {
    /* The video element will handle invalid addresses. */
  }
}

const safeJson = (value: string) => JSON.stringify(value).replace(/</g, "\\u003c");

/**
 * Runs as the initial HTML arrives, before React has downloaded and hydrated.
 * `cinematic`: the page plays the shot's cinematic, so its ad is fetched as well.
 */
export function mobileShotBootstrap(shotId: string, { cinematic = true } = {}): string {
  return `(function(){try{
var uid=localStorage.getItem('userId');
if(!uid||!/^(US|IN)_\\+[1-9]\\d{6,14}$/.test(uid))return;
var id=${safeJson(shotId)};
var path='/api/shots/'+encodeURIComponent(id)+'?userId='+encodeURIComponent(uid)+'&view=player';
var controller=new AbortController();
var timer=setTimeout(function(){controller.abort();},12000);
var entry={path:path,created:Date.now()};
function kind(v){return String(v||'').trim().toLowerCase();}
function convert(v){if(!v)return '';v=String(v).trim();if(!v)return '';if(v.indexOf('://')>=0)return v;return 'https://d3swqc5tw3uwwq.cloudfront.net'+(v.charAt(0)==='/'?v:'/'+v);}
function hint(rel,href){try{if(!href)return;var u=new URL(href,location.href);if(u.origin===location.origin||!/^https?:$/.test(u.protocol))return;var links=document.querySelectorAll('link[rel="'+rel+'"]');for(var i=0;i<links.length;i++){if(links[i].href===u.origin+'/')return;}var l=document.createElement('link');l.rel=rel;l.href=u.origin;document.head.appendChild(l);}catch(e){}}
entry.promise=fetch(path,{cache:'no-store',signal:controller.signal,headers:{'Content-Type':'application/json'},priority:'high'}).then(function(res){
 if(!res.ok)throw new Error('Shot request failed');
 return res.json();
}).then(function(data){
 var s=data.shot&&typeof data.shot==='object'?data.shot:data;
 if(typeof s.shotId!=='string'&&!(data.shot&&typeof data.shot==='object'))throw new Error('Shot not found');
 try{
  var items=Array.isArray(s.mediaItems)?s.mediaItems:[];
  var video=items.find(function(m){return kind(m.mediaKind)==='shot_reel'&&m.mediaUrl;});
  var poster=items.find(function(m){return kind(m.mediaKind)==='shot_reel_thumbnail'&&m.mediaUrl;});
  if(${cinematic}&&video){
   hint('dns-prefetch',convert(video.mediaUrl));hint('preconnect',convert(video.mediaUrl));
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    entry.ad=fetch('/api/ads/pre-roll?placement=personal_cinematic&shotId='+encodeURIComponent(id),{cache:'no-store',signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(2500):undefined})
     .then(function(r){return r.status===200?r.json():null;})
     .then(function(d){var a=d&&d.ad;return a&&a.mediaUrl&&a.impressionId?a:null;})
     .catch(function(){return null;});
   }
  }
  if(${cinematic}&&video&&poster){
   var p=convert(poster.mediaUrl);hint('dns-prefetch',p);hint('preconnect',p);
  }
 }catch(e){}
 return s;
}).finally(function(){clearTimeout(timer);});
entry.promise.catch(function(){});
window.__teeshotEarlyShot=entry;
}catch(e){}})();`;
}

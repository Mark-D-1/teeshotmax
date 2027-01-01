import { api, type Shot } from "@/lib/api";

type SwingsAnswer = { shots: Shot[]; total: number };
type EarlySwings = { path: string; created: number; promise: Promise<SwingsAnswer> };

/** Asks for the swings list while the page's HTML is still arriving, before React has started. */
export const EARLY_SWINGS_SCRIPT = `(function(){try{
var uid=localStorage.getItem('userId');
if(!uid||!/^(US|IN)_\\+[1-9]\\d{6,14}$/.test(uid))return;
var path='/api/shots?userId='+encodeURIComponent(uid)+'&limit=50&offset=0&view=player';
var c=new AbortController(),t=setTimeout(function(){c.abort();},12000);
var p=fetch(path,{cache:'no-store',signal:c.signal,headers:{'Content-Type':'application/json'}}).then(function(r){
 if(!r.ok)throw new Error('Swings request failed');
 return r.json();
}).finally(function(){clearTimeout(t);});
p.catch(function(){});
window.__teeshotEarlySwings={path:path,created:Date.now(),promise:p};
}catch(e){}})();`;

/** The list asked for by the script above when it is for this player and recent, otherwise a normal request. */
export function getSwings(uid: string): Promise<SwingsAnswer> {
  const w = window as Window & { __teeshotEarlySwings?: EarlySwings };
  const early = w.__teeshotEarlySwings;
  delete w.__teeshotEarlySwings;
  const load = () => api.shots.list(uid, 50, 0);
  const usable =
    early?.path === `/api/shots?userId=${encodeURIComponent(uid)}&limit=50&offset=0&view=player` &&
    Date.now() - early.created < 15000;
  return usable && early ? early.promise.catch(load) : load();
}

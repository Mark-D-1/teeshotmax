import { InlineScript } from "@/components/teeshot/InlineScript";

const THEME_BOOTSTRAP = `(function(){try{var s=localStorage.getItem('teeshot-theme');var t=(s==='light'||s==='dark')?s:'light';document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(!m){m=document.createElement('meta');m.setAttribute('name','theme-color');(document.head||document.documentElement).appendChild(m);}m.removeAttribute('media');m.setAttribute('content',t==='light'?'#F4F7F5':'#071A0F');}catch(e){}})();`;

/**
 * A plain inline script so the stored theme is set before the first paint.
 * (next/script "beforeInteractive" only runs once the Next runtime does.)
 */
export function TeeshotThemeInit() {
  return <InlineScript id="teeshot-theme-bootstrap" code={THEME_BOOTSTRAP} />;
}

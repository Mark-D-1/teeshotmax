import Script from "next/script";

const THEME_BOOTSTRAP = `(function(){try{var s=localStorage.getItem('teeshot-theme');var t=(s==='light'||s==='dark')?s:(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(!m){m=document.createElement('meta');m.setAttribute('name','theme-color');(document.head||document.documentElement).appendChild(m);}m.removeAttribute('media');m.setAttribute('content',t==='light'?'#F4F7F5':'#071A0F');}catch(e){}})();`;

export function TeeshotThemeInit() {
  return (
    <Script id="teeshot-theme-bootstrap" strategy="beforeInteractive">
      {THEME_BOOTSTRAP}
    </Script>
  );
}
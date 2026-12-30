import Script from "next/script";

const THEME_BOOTSTRAP = `(function(){try{var s=localStorage.getItem('teeshot-theme');var t=(s==='light'||s==='dark')?s:(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(!m){m=document.createElement('meta');m.setAttribute('name','theme-color');(document.head||document.documentElement).appendChild(m);}m.removeAttribute('media');m.setAttribute('content',t==='light'?'#F4F7F5':'#071A0F');document.querySelectorAll('img[src*="logo-original-"]').forEach(function(img){if(img.classList.contains('logo-light')||img.classList.contains('logo-dark'))return;var p=img.closest('.foot,.site-foot,.tv-stage,.hero,.banner,.story,.side,.side-brand');if(p&&!img.closest('.side')){img.setAttribute('src',t==='light'?'/media/logo-original-light.png':'/media/logo-original-dark.png');return;}if(p){img.setAttribute('src','/media/logo-original-dark.png');return;}img.setAttribute('src',t==='light'?'/media/logo-original-light.png':'/media/logo-original-dark.png');});}catch(e){}})();`;

export function TeeshotThemeInit() {
  return (
    <Script id="teeshot-theme-bootstrap" strategy="beforeInteractive">
      {THEME_BOOTSTRAP}
    </Script>
  );
}
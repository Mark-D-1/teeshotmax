import { InlineScript } from "@/components/teeshot/InlineScript";
import "./m.css";

/**
 * Before paint: a signed-in player opening a sign-in page goes straight on.
 * localStorage is the source of truth, so the cookie proxy.ts reads is refreshed here.
 */
const SIGNED_IN_REDIRECT = `(function(){try{if(!/^\\/m\\/login(\\.html)?\\/?$/.test(location.pathname))return;var u=localStorage.getItem('userId');if(!u||!/^(US|IN)_\\+[1-9]\\d{6,14}$/.test(u))return;document.cookie='teeshot_authed=1; path=/; SameSite=Lax; max-age=31536000';var n=new URLSearchParams(location.search).get('next');location.replace(n&&n.indexOf('/m/')===0&&!/\\/(login|register)/.test(n)?n:'/m/play');}catch(e){}})();`;

export default function MobileLayout({ children }: LayoutProps<"/m">) {
  return (
    <>
      <InlineScript id="teeshot-signed-in" code={SIGNED_IN_REDIRECT} />
      {children}
    </>
  );
}

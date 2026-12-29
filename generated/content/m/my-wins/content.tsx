// @ts-nocheck
/* eslint-disable */
/* Auto-generated from content/m/my-wins.html. Do not edit by hand; run npm run generate. */
import React from "react";
import { MobileNav } from "@/components/mobile/mobile-nav";

export default function MMyWinsContent() {
  return (
    <>
      <div>
        <svg width={0} height={0} style={{position: 'absolute'}} aria-hidden="true"><symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></symbol></svg>
        <div className="tp-play swings-screen wins-screen" id="tp-play">
          <header className="top"><a href="/m/" aria-label="TeeShot home"><img width={119} height={22} className="ts-logo logo logo-light" src="/media/logo-original-light.png" alt="TeeShot.ai" /><img width={119} height={22} className="ts-logo logo logo-dark" src="/media/logo-original-dark.png" alt="TeeShot.ai" /></a><MobileNav /></header>
          <main className="scroll">
            <div className="ph" style={{paddingBottom: 16}}><h1>My <span className="ac">Wins</span></h1><p>Prizes from your verified swings.</p></div>
            <div className="px" id="wins-total" hidden><div className="card wins won"><span className="ico" style={{color: 'var(--money)'}}><svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6" /></svg></span><div style={{flex: 1}}><div className="small muted" style={{fontWeight: 600}}>Total won</div><div className="num money" data-teeshot-wins-amt style={{fontSize: 30, lineHeight: '1.1'}} /><div className="small muted" data-teeshot-wins-meta="" /></div><a className="link" href="/m/my-swings">My swings</a></div></div>
            <section className="sec"><div className="sec-h"><h2>Wins</h2><a href="/m/my-swings">All swings</a></div>
              <div className="group" data-teeshot-swings-group=""><div className="ts-skel-rows" role="status" aria-label="Loading your wins"><span className="ts-shimmer" /><span className="ts-shimmer" /><span className="ts-shimmer" /></div></div>
              <p className="small faint mt3">Winnings are sent to your account once the win is verified.</p>
            </section>
            <section className="sec" style={{paddingBottom: 8}}><div className="group"><a className="item sw" href="/m/support"><span className="ico"><svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx={12} cy={12} r={9} /><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01" /></svg></span><div className="grow"><div className="t">Question about a payout?</div><div className="m">Open a support ticket</div></div><svg className="chev" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></a></div></section>
          </main>
        </div>
      </div>
      
    </>
  );
}

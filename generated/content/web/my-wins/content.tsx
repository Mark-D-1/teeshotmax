// @ts-nocheck
/* eslint-disable */
/* Auto-generated from content/web/my-wins.html. Do not edit by hand; run npm run generate. */
import React from "react";

export default function WebMyWinsContent() {
  return (
    <>
      <div>
        <svg width={0} height={0} style={{position: 'absolute'}} aria-hidden="true"><symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></symbol></svg>
        <div className="tp-play swings-screen wins-screen" id="tp-play">
          <header className="top"><a href="/web/" aria-label="TeeShot home"><img className="logo logo-light" src="/media/logo-original-light.png" alt="TeeShot.ai" /><img className="logo logo-dark" src="/media/logo-original-dark.png" alt="TeeShot.ai" /></a><div className="right"><a className="hplay ts-head-play" href="/web/play">Play <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a><button className="burger" type="button" id="open-menu" aria-label="Open menu" aria-expanded="false" aria-controls="drawer"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg></button></div></header>
          <main className="scroll">
            <div className="ph" style={{paddingBottom: 16}}><h1>My <span className="ac">Wins</span></h1><p>Prizes from your verified swings.</p></div>
            <div className="px"><div className="card wins won"><span className="ico" style={{color: 'var(--money)'}}><svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6" /></svg></span><div style={{flex: 1}}><div className="small muted" style={{fontWeight: 600}}>Total won</div><div className="num money" style={{fontSize: 30, lineHeight: '1.1'}}>$250</div><div className="small muted">1 win from 6 swings</div></div><a className="link" href="/web/my-swings">My swings</a></div></div>
            <section className="sec"><div className="sec-h"><h2>Wins</h2><a href="/web/my-swings">All swings</a></div>
              <div className="group"><a className="item sw" href="/web/shot-result"><div className="media th"><img src="/media/swing-c-sm.jpg" alt="" /><span className="dur">0:10</span></div><div className="grow"><div className="t">Closest to Pin · 1st</div><div className="m">Glen Eagle Golf Club · Hole 7 · Nov 21</div><div className="m">3 ft 8 in from the pin</div><div className="mt1"><span className="status s-ready">Verified · Paid out</span></div></div><span className="num money" style={{fontSize: 20}}>$250</span></a></div>
              <p className="small faint mt3">Winnings are sent to your account once the win is verified.</p>
            </section>
            <section className="sec" style={{paddingBottom: 8}}><div className="group"><a className="item sw" href="/web/support"><span className="ico"><svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx={12} cy={12} r={9} /><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01" /></svg></span><div className="grow"><div className="t">Question about a payout?</div><div className="m">Open a support ticket</div></div><svg className="chev" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></a></div></section>
          </main>
          <div className="sheet drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="scrim" data-close="" />
            <div className="panel">
              <div className="top"><button className="icon-btn" type="button" aria-label="Close menu" data-close=""><svg aria-hidden="true"><use href="#i-x" /></svg></button></div>
              <div className="who"><span className="av" aria-hidden="true">A</span><span><b>Alex M</b><small>Signed in</small></span></div>
              <nav aria-label="Menu">
                <a href="/web/play">Play</a><a href="/web/my-swings">My Swings</a><a href="/web/my-wins" aria-current="page">My Wins</a><a href="/web/how-to-play">How to play</a><a href="/web/find-course">Find a Course</a><a href="/web/leaderboard">Leaderboard</a><a href="/web/support">Support</a><a className="out" href="/web/login">Log out</a>
              </nav>
            </div>
          </div>
        </div>
      </div>
      
    </>
  );
}

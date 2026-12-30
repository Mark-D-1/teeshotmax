// @ts-nocheck
/* eslint-disable */
/* Auto-generated from content/m/shot-result.html. Do not edit by hand; run npm run generate. */
import React from "react";

export default function MShotResultContent() {
  return (
    <>
      <div>
        <svg width={0} height={0} style={{position: 'absolute'}} aria-hidden="true">
          <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></symbol>
          <symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></symbol>
          <symbol id="i-left" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-right" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-arrow" viewBox="0 0 20 20"><path d="M3.5 10h12M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-share" viewBox="0 0 24 24"><path d="M12 3v12M7 8l5-5 5 5" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" /></symbol>
          <symbol id="i-pause" viewBox="0 0 24 24"><path d="M7 4.5h3.5v15H7zM13.5 4.5H17v15h-3.5z" fill="currentColor" /></symbol>
          <symbol id="i-tri" viewBox="0 0 24 24"><path d="M7 4.5l13 7.5-13 7.5z" fill="currentColor" /></symbol>
          <symbol id="i-full" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-mute" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" /><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></symbol>
          <symbol id="i-sound" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></symbol>
          <symbol id="i-flag" viewBox="0 0 24 24"><path d="M7 21.5V2.5" stroke="#fff" strokeWidth={2} strokeLinecap="round" /><path d="M7.9 2.9L18.5 7.2 7.9 11.5z" fill="#fff" /></symbol>
          <symbol id="i-rank" viewBox="0 0 24 24"><path d="M4 20h16M6 20v-6h4v6M10 20V8h4v12M14 20v-9h4v9" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" /></symbol>
          <symbol id="i-video" viewBox="0 0 24 24"><rect x={3} y={5} width={18} height={14} rx={3} fill="none" stroke="currentColor" strokeWidth={2} /><path d="M10.5 9.5v5l4-2.5z" fill="currentColor" /></symbol>
          <symbol id="i-play" viewBox="0 0 24 24"><circle cx={12} cy={12} r={9} fill="none" stroke="currentColor" strokeWidth={2} /><path d="M10 8.5v7l6-3.5z" fill="currentColor" /></symbol>
          <symbol id="i-board" viewBox="0 0 24 24"><path d="M5 20V11M12 20V5M19 20v-6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></symbol>
        </svg>
        <div className="app">
          <header className="head">
            <a href="/m/" aria-label="TeeShot.ai home"><img className="logo logo-light" src="/media/logo-original-light.png" alt="TeeShot.ai" /><img className="logo logo-dark" src="/media/logo-original-dark.png" alt="TeeShot.ai" /></a>
            <div className="head-right"><a className="login ts-head-play" href="/m/play">Play <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a><button className="icon-btn" type="button" id="open-menu" aria-label="Open menu" aria-expanded="false" aria-controls="drawer"><svg aria-hidden="true"><use href="#i-menu" /></svg></button></div>
          </header>
          <main>
            <div className="topbar">
              <a className="back" href="/m/my-swings"><svg aria-hidden="true"><use href="#i-left" /></svg>Back</a>
              <button className="icon-btn" type="button" id="share" aria-label="Share this swing"><svg aria-hidden="true"><use href="#i-share" /></svg></button>
            </div>
            <p className="chy"><span>Tee shot</span><span /></p>
            <h1 className="display">Your <span className="red-word">shot</span></h1>
            <p className="meta" />
            <div className="reel">
              <video id="rv" muted loop playsInline preload="metadata" aria-label="Your shot reel: the swing, the shot tracer and a slow-motion replay" />
              <div className="vbar">
                <button className="vbtn" type="button" id="rv-play" aria-label="Play video"><svg aria-hidden="true"><use href="#i-tri" /></svg></button>
                <div className="track" id="rv-track" role="slider" tabIndex={0} aria-label="Seek" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}><span><i id="rv-bar" /></span></div>
                <button className="vbtn" type="button" id="rv-sound" aria-label="Turn sound on"><svg aria-hidden="true"><use href="#i-mute" /></svg></button>
                <button className="vbtn" type="button" id="rv-full" aria-label="Full screen"><svg aria-hidden="true"><use href="#i-full" /></svg></button>
              </div>
            </div>
            <section className="stats" aria-label="Shot data">
              <div className="pin">
                <div><small>Distance to pin</small><b className="display">—</b></div>
                <span className="flag" aria-hidden="true"><svg><use href="#i-flag" /></svg></span>
              </div>
              <div className="trio">
                <div><small>Ball speed</small><b className="display">—</b></div>
                <div><small>Total distance</small><b className="display">—</b></div>
                <div><small>Launch angle</small><b className="display">—</b></div>
              </div>
            </section>
            <a className="rank" href="/m/leaderboard">
              <span className="ic" aria-hidden="true"><svg><use href="#i-rank" /></svg></span>
              <span><b>See today’s ranking</b><small>Where you stand against today’s players</small></span>
            </a>
            <section className="coach" hidden aria-labelledby="coach-title">
              <div className="coach-top">
                <div className="ring" role="img" aria-label="Swing score">
                  <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx={32} cy={32} r={27} fill="none" stroke="#24472F" strokeWidth={6} /><circle cx={32} cy={32} r={27} fill="none" stroke="#FFE14D" strokeWidth={6} strokeLinecap="round" strokeDasharray="0 169.65" /></svg>
                  <b aria-hidden="true" />
                </div>
                <div><small>AI Coach · Ready</small><strong id="coach-title">Your swing score</strong></div>
              </div>
              <p>Your tips, drills, and coaching video for this swing.</p>
              <a className="btn btn-white" href="/m/coaching">See your AI coaching results <svg aria-hidden="true"><use href="#i-right" /></svg></a>
            </section>
            <a className="btn btn-red" href="/m/play">Enter Contest <svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
          </main>
          <p className="toast" id="toast" role="status" aria-live="polite" />
        </div>
        {/* menu */}
        <div className="sheet drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="scrim" data-close="" />
          <div className="panel">
            <div className="top"><button className="icon-btn" type="button" aria-label="Close menu" data-close=""><svg aria-hidden="true"><use href="#i-x" /></svg></button></div>
            <div className="who"><span className="av" aria-hidden="true">A</span><span><b>Alex M</b><small>Signed in</small></span></div>
            <nav aria-label="Menu">
              <a href="/m/play">Play</a><a href="/m/my-swings" aria-current="page">My Swings</a><a href="/m/my-wins">My Wins</a><a href="/m/how-to-play">How to play</a><a href="/m/find-course">Find a Course</a><a href="/m/leaderboard">Leaderboard</a><a href="/m/support">Support</a><a className="out" href="/m/login">Log out</a>
            </nav>
          </div>
        </div>
      </div>
      
    </>
  );
}

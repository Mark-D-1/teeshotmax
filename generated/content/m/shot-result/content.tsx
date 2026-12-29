// @ts-nocheck
/* eslint-disable */
/* Auto-generated from content/m/shot-result.html. Do not edit by hand; run npm run generate. */
import React from "react";
import { MobileNav } from "@/components/mobile/mobile-nav";

export default function MShotResultContent() {
  return (
    <>
      <div>
        <svg width={0} height={0} style={{position: 'absolute'}} aria-hidden="true">
          <symbol id="i-left" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-right" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-arrow" viewBox="0 0 20 20"><path d="M3.5 10h12M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-share" viewBox="0 0 24 24"><path d="M12 3v12M7 8l5-5 5 5" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" /></symbol>
          <symbol id="i-pause" viewBox="0 0 24 24"><path d="M7 4.5h3.5v15H7zM13.5 4.5H17v15h-3.5z" fill="currentColor" /></symbol>
          <symbol id="i-tri" viewBox="0 0 24 24"><path d="M7 4.5l13 7.5-13 7.5z" fill="currentColor" /></symbol>
          <symbol id="i-full" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-mute" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" /><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></symbol>
          <symbol id="i-sound" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></symbol>
          <symbol id="i-flag" viewBox="0 0 24 24"><path d="M7 21.5V2.5" stroke="currentColor" strokeWidth={2} strokeLinecap="round" /><path d="M7.9 2.9L18.5 7.2 7.9 11.5z" fill="currentColor" /></symbol>
        </svg>
        <div className="app optb">
          <header className="head">
            <a href="/m/" aria-label="TeeShot.ai home"><img className="ts-logo logo-dark" src="/media/logo-original-dark.png" alt="TeeShot.ai" width={119} height={22} /><img className="ts-logo logo-light" src="/media/logo-original-light.png" alt="TeeShot.ai" width={119} height={22} /></a>
            <MobileNav />
          </header>
          <main>
            <div id="shot-skel" className="optb-skel" role="status" aria-label="Loading your shot">
              <div className="optb-skel-video">
                <div className="ts-skel-bleed" aria-hidden="true" />
                <span className="vback" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 6-6 6 6 6" /></svg></span>
                <span className="vmenu" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg></span>
                <div className="ts-skel-status">
                  <span className="ts-skel-spin" aria-hidden="true" />
                  <div><b>Loading your shot…</b><small>Fetching the video and shot data</small></div>
                </div>
              </div>
              <div className="sheet optb-skel-sheet">
                <span className="ts-shimmer ts-shimmer-pill" style={{height: 26, width: 220}} />
                <div className="ts-skel-titlerow">
                  <span className="ts-shimmer" style={{height: 34, width: 168}} />
                  <span className="ts-shimmer" style={{height: 44, width: 44, borderRadius: 12}} />
                </div>
                <span className="ts-shimmer" style={{height: 14, width: 180}} />
              </div>
            </div>
            <div id="shot-stage" className="reel">
              <video id="rv" muted loop playsInline preload="metadata" aria-label="Your shot reel: the swing, the shot tracer and a slow-motion replay" />
              <a className="vback" href="/m/my-swings" aria-label="Back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg></a>
              <button className="vmenu" type="button" id="shot-menu" aria-label="Open menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg></button>
              <div className="vbar ctrls">
                <div className="seek">
                  <span className="vtime" id="rv-cur">0:00</span>
                  <div className="track" id="rv-track" role="slider" tabIndex={0} aria-label="Seek" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}><span><i id="rv-bar" /></span><b className="thumb" id="rv-thumb" aria-hidden="true" /></div>
                  <span className="vtime" id="rv-dur">0:00</span>
                </div>
                <div className="crow">
                  <button className="vbtn" type="button" id="rv-play" aria-label="Play video"><svg aria-hidden="true"><use href="#i-tri" /></svg></button>
                  <div className="cgrp">
                    <button className="vbtn" type="button" id="rv-sound" aria-label="Turn sound on"><svg aria-hidden="true"><use href="#i-mute" /></svg></button>
                    <button className="vbtn" type="button" id="rv-full" aria-label="Full screen"><svg aria-hidden="true"><use href="#i-full" /></svg></button>
                  </div>
                </div>
              </div>
            </div>
            <div id="shot-data" className="sheet" hidden>
              <div className="sheet-top">
                <span className="eyebrow-pill" id="shot-pill"><i className="dot" aria-hidden="true" /><span id="shot-pill-text">Tee shot</span></span>
              </div>
              <div className="titlerow">
                <h1 className="display">Your <span className="red-word">shot</span></h1>
                <button className="sharebtn" type="button" id="share" aria-label="Share this shot"><svg aria-hidden="true"><use href="#i-share" /></svg></button>
              </div>
              <p className="meta" />
              <h2 className="display sec-h">Shot <span className="red-word">data</span></h2>
              <section className="stats" aria-label="Shot data">
                <div className="pin">
                  <div><small>Distance to pin</small><b className="display" /></div>
                  <span className="flag" aria-hidden="true"><svg><use href="#i-flag" /></svg></span>
                </div>
                <div className="trio">
                  <div><small>Ball speed</small><b className="display">—</b></div>
                  <div><small>Total distance</small><b className="display">—</b></div>
                  <div><small>Launch angle</small><b className="display">—</b></div>
                </div>
                <p className="nm-note">Not measured on this shot</p>
              </section>
              <a className="coach coachcta" href="/m/coaching" hidden aria-labelledby="coach-title">
                <div className="coach-top">
                  <div className="ring" role="img" aria-label="Swing score">
                    <svg viewBox="0 0 60 60" aria-hidden="true"><circle cx={30} cy={30} r={25} fill="none" stroke="#1E4A30" strokeWidth={5} /><circle cx={30} cy={30} r={25} fill="none" stroke="#FFE14D" strokeWidth={5} strokeLinecap="round" strokeDasharray="0 157.08" /></svg>
                    <b aria-hidden="true" />
                  </div>
                  <div className="coach-info">
                    <small>AI Coaching Ready</small>
                    <strong id="coach-title">Your swing score</strong>
                    <p className="coach-sub">Tips, drills and coaching video for this swing</p>
                  </div>
                </div>
                <span className="coach-go" aria-hidden="true"><svg><use href="#i-arrow" /></svg></span>
              </a>
              <a className="btn btn-red" href="/m/play">Enter Contest <svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
            </div>
          </main>
          <p className="toast" id="toast" role="status" aria-live="polite" />
        </div>
      </div>
      
    </>
  );
}

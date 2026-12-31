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
            <div className="hyb-topnav">
              <a className="vback" href="/m/my-swings" aria-label="Back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg></a>
              <button className="vmenu" type="button" id="shot-menu" aria-label="Open menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg></button>
            </div>
            <div id="shot-skel" className="optb-skel hyb-skel" role="status" aria-label="Loading your shot">
              <div className="hyb-hero">
                <div className="optb-skel-video">
                  <div className="ts-skel-bleed" aria-hidden="true" />
                  <div className="ts-skel-status">
                    <span className="ts-skel-spin" aria-hidden="true" />
                    <div><b>Loading your shot…</b><small>Fetching the video and shot data</small></div>
                  </div>
                </div>
                <div className="hyb-peek" aria-hidden="true"><span className="hyb-handle"><span /></span><span className="hyb-cue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 14 6-6 6 6" /></svg><span>Scroll to see shot details</span></span></div>
              </div>
            </div>
            <section className="hyb-hero" id="shot-hero" aria-label="Shot video">
              <div id="shot-stage" className="reel">
                <video id="rv" muted loop playsInline preload="auto" aria-label="Your shot reel: the swing, the shot tracer and a slow-motion replay" />
                <div className="hyb-rail">
                  <button className="hyb-railbtn primary" type="button" id="rv-full" aria-label="Full screen"><svg aria-hidden="true"><use href="#i-full" /></svg></button>
                  <button className="hyb-railbtn" type="button" id="share" aria-label="Share this shot"><svg aria-hidden="true"><use href="#i-share" /></svg></button>
                </div>
                <div className="vbar ctrls hyb-slim">
                    <button className="hyb-rbtn play main-play" type="button" id="rv-play" aria-label="Play video"><svg aria-hidden="true"><use href="#i-tri" /></svg></button>
                  <div className="seek">
                    <span className="vtime" id="rv-cur">0:00</span>
                    <div className="track" id="rv-track" role="slider" tabIndex={0} aria-label="Seek" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}><span><i id="rv-bar" /></span><b className="thumb" id="rv-thumb" aria-hidden="true" /></div>
                    <span className="vtime" id="rv-dur">0:00</span>
                  </div>
                  <div className="crow hyb-hidden-ctrls" hidden>
                    <div className="cgrp">
                      <button className="vbtn" type="button" id="rv-sound" aria-label="Turn sound on"><svg aria-hidden="true"><use href="#i-mute" /></svg></button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hyb-peek" id="shot-peek">
                <button className="hyb-handle" type="button" data-hyb-scroll aria-label="Scroll to see shot details"><span /></button>
                <button className="hyb-cue" type="button" data-hyb-scroll=""><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 14 6-6 6 6" /></svg><span>Scroll to see shot details</span></button>
              </div>
            </section>
            <div id="shot-data" className="sheet hyb-details" hidden>
              <header className="hyb-head" id="shot-head">
                <p className="hyb-eyebrow" id="shot-eyebrow" />
                <h1 className="display hyb-verdict" id="shot-verdict" />
              </header>
              <section className="hyb-replaysec" id="replay3d" hidden aria-label="3D replay">
                <div className="hyb-replay">
                  <div className="hyb-rstage">
                    <video id="r3v" muted loop playsInline preload="none" aria-label="3D replay of the ball flight" />
                    <span className="hyb-badge"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1.2v9.6L11 6z" fill="currentColor" /></svg><span>3D Replay</span></span>
                    <div className="hyb-rail hyb-rrail">
                      <button className="hyb-railbtn primary" type="button" id="r3-full" aria-label="Full screen 3D replay"><svg aria-hidden="true"><use href="#i-full" /></svg></button>
                      <button className="hyb-railbtn" type="button" id="share-3d" data-share-kind="replay3d" aria-label="Share 3D replay"><svg aria-hidden="true"><use href="#i-share" /></svg></button>
                    </div>
                    <div className="hyb-rctrls">
                      <button className="hyb-rbtn play" type="button" id="r3-play" aria-label="Play 3D replay"><svg aria-hidden="true"><use href="#i-tri" /></svg></button>
                      <div className="seek">
                        <span className="vtime" id="r3-cur">0:00</span>
                        <div className="track" id="r3-track" role="slider" tabIndex={0} aria-label="Seek 3D replay" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}><span><i id="r3-bar" /></span><b className="thumb" id="r3-thumb" aria-hidden="true" /></div>
                        <span className="vtime" id="r3-dur">0:00</span>
                      </div>
                      <button className="hyb-rbtn" type="button" id="r3-sound" aria-label="Turn sound on"><svg aria-hidden="true"><use href="#i-mute" /></svg></button>
                    </div>
                  </div>
                </div>
              </section>
              <section className="hyb-msec stats" id="shot-metrics" hidden aria-labelledby="shot-metrics-h">
                <h2 className="hyb-mh" id="shot-metrics-h">Shot <span className="red-word">Metrics</span></h2>
                <div className="hyb-mcard" id="shot-metrics-card" />
              </section>
              <a className="coach coachcta hyb-coach" href="#" aria-labelledby="coach-title" data-coach-noop={1}>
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
            </div>
          </main>
          <p className="toast" id="toast" role="status" aria-live="polite" />
        </div>
      </div>
      
    </>
  );
}

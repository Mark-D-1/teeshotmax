// @ts-nocheck
/* eslint-disable */
/* Auto-generated from content/m/coaching.html. Do not edit by hand; run npm run generate. */
import React from "react";
import { MobileNav } from "@/components/mobile/mobile-nav";

export default function MCoachingContent({ shotId }: { shotId?: string } = {}) {
  return (
    <>
      <div>
        <svg width={0} height={0} style={{position: 'absolute'}} aria-hidden="true">
          <symbol id="i-left" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-right" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-down" viewBox="0 0 24 24"><path d="M12 4v15M6 13l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-pause" viewBox="0 0 24 24"><path d="M7 4.5h3.5v15H7zM13.5 4.5H17v15h-3.5z" fill="currentColor" /></symbol>
          <symbol id="i-tri" viewBox="0 0 24 24"><path d="M7 4.5l13 7.5-13 7.5z" fill="currentColor" /></symbol>
          <symbol id="i-full" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></symbol>
        </svg>
        <div className="app coach-h4">
          <header className="head" hidden />
          <main>
            <div className="topbar">
              <a className="back" href={shotId ? "/m/shot-result/" + encodeURIComponent(shotId) : "/m/shot-result"}><span className="coach-back-icon"><svg aria-hidden="true"><use href="#i-left" /></svg></span>Back to shot result</a>
              <span className="eyebrow-pill" id="coach-pill" hidden><i className="dot" aria-hidden="true" /><span id="coach-pill-text">AI Coach</span></span>
              <MobileNav />
            </div>
            <div className="coach-heading">
              <p className="coach-eyebrow" id="coach-eyebrow" />
              <h1 className="display">AI <span className="red-word">coaching</span></h1>
            </div>
            <div id="coach-skel" className="ts-skel-page ts-skel-v3" role="status" aria-label="Loading your coaching">
              <div className="ts-skel-bleed ts-skel-bleed--coach">
                <div className="ts-skel-status">
                  <span className="ts-skel-spin" aria-hidden="true" />
                  <div>
                    <b>Analyzing your swing…</b>
                    <small>Scoring your 5 swing steps</small>
                    <div className="ts-skel-prog5" aria-hidden="true"><i className="on" /><i className="on" /><i /><i /><i /></div>
                  </div>
                </div>
              </div>
              <div className="ts-shimmer" style={{height: 152, borderRadius: 16}} />
            </div>
            <div id="coach-data" hidden>
              <section className="coach-wait" id="coach-wait" hidden role="status"><b /><p /></section>
              <section id="fix-first" hidden aria-labelledby="fix-first-title" />
              {/* full-bleed coaching video */}
              <div className="coach-vid-wrap" id="steps-vid">
                <video id="sv" muted loop playsInline preload="metadata" aria-label="AI coaching video of your swing" />
                <div className="vbar coach-controls">
                  <button className="vbtn coach-play" type="button" id="sv-play" aria-label="Play video"><svg aria-hidden="true"><use href="#i-tri" /></svg></button>
                  <span className="coach-time" aria-hidden="true">0:00</span>
                  <input className="coach-seek" type="range" min={0} max={1000} step={1} defaultValue={0} aria-label="Coaching video progress" />
                  <button className="vbtn coach-full" type="button" id="sv-full" aria-label="Full screen"><svg aria-hidden="true"><use href="#i-full" /></svg></button>
                </div>
                <div id="segs" hidden />
              </div>
              {/* compact swing score */}
              <section className="score compact" aria-label="Swing score">
                <div className="score-row">
                  <div className="ring" role="img" aria-label="Swing score">
                    <svg viewBox="0 0 60 60" aria-hidden="true"><circle cx={30} cy={30} r={25} fill="none" stroke="#1E4A30" strokeWidth={5} /><circle cx={30} cy={30} r={25} fill="none" stroke="#F5D442" strokeWidth={5} strokeLinecap="round" strokeDasharray="0 157.08" /></svg>
                    <b aria-hidden="true" />
                  </div>
                  <div className="score-info">
                    <div className="score-line">
                      <div className="score-id">
                        <small>Swing score</small>
                        <span className="of" />
                      </div>
                      <span className="band-pill" />
                    </div>
                    <div className="scale" aria-hidden="true">
                      <div className="scale-bar"><i /><i /><i /></div>
                      <span className="marker" style={{left: 0}} />
                      <div className="scale-lbl"><span>Developing</span><span>Mid 45–69</span><span>High 70+</span></div>
                    </div>
                  </div>
                </div>
                <div className="focus-row" id="focus-row">
                  <span className="focus-h">Work on</span>
                  <ul className="chips" aria-label="Key areas" />
                </div>
              </section>
              {/* this shot */}
              <section className="blk" id="land-closer" hidden aria-labelledby="land-closer-title">
                <h2 className="display h2" id="land-closer-title">How to land it closer</h2>
                <div id="land-closer-mount" />
              </section>
              <section className="blk" id="shot-review" hidden aria-labelledby="shot-review-title">
                <h2 className="display h2" id="shot-review-title">Shot <span className="red-word">review</span></h2>
                <p className="sub">What your ball and body did on this shot.</p>
                <div id="shot-review-mount" />
              </section>
              {/* step by step */}
              <section className="blk" id="steps" aria-labelledby="steps-title">
                <p className="eyebrow">Your swing in 5 steps</p>
                <h2 className="display h2" id="steps-title">Step by <span className="red-word">step</span></h2>
                <div className="steps-rail" id="rail" role="tablist" aria-label="Swing steps" />
                <article className="tip" id="tip" role="tabpanel" aria-live="polite">
                  <div className="tip-top"><span className="kind" id="tip-kind" hidden /><span className="count" id="tip-count" /></div>
                  <h3 className="display" id="tip-title" />
                  <p id="tip-cue" />
                </article>
                <div className="nav3">
                  <button className="sq" type="button" id="prev" aria-label="Previous step"><svg aria-hidden="true"><use href="#i-left" /></svg></button>
                  <button className="sq" type="button" id="next" aria-label="Next step"><svg aria-hidden="true"><use href="#i-right" /></svg></button>
                </div>
              </section>
              {/* swing trace */}
              <section className="blk" id="trace" aria-labelledby="trace-title">
                <h2 className="display h2" id="trace-title">Swing <span className="red-word">trace</span></h2>
                <p className="sub">Your club path traced through the swing, with what our AI coach saw in it.</p>
                <div className="vid">
                  <video id="tv" muted loop playsInline preload="metadata" aria-label="Swing trace video: your club path drawn through the swing" />
                  <div className="vbar coach-controls">
                    <button className="vbtn coach-play" type="button" id="tv-play" aria-label="Play video"><svg aria-hidden="true"><use href="#i-tri" /></svg></button>
                    <span className="coach-time" aria-hidden="true">0:00</span>
                    <input className="coach-seek" type="range" min={0} max={1000} step={1} defaultValue={0} aria-label="Swing trace video progress" />
                    <button className="vbtn coach-full" type="button" id="tv-full" aria-label="Full screen"><svg aria-hidden="true"><use href="#i-full" /></svg></button>
                  </div>
                  <div id="tv-bar" hidden />
                </div>
                <div className="legend" aria-hidden="true"><span><i style={{background: '#F5E04A'}} />Going back</span><span><i style={{background: '#E8452F'}} />Coming down</span></div>
                <div className="saw">
                  <p className="eyebrow" style={{margin: 0}}>What our coach saw</p>
                  <p />
                </div>
              </section>
              <section className="blk" id="swing-compare" hidden aria-labelledby="swing-compare-title">
                <h2 className="display h2" id="swing-compare-title">Your swing, <span className="red-word">compared</span></h2>
                <p className="sub">Pictures from your swing with lines that show what to fix or what you did well.</p>
                <div id="swing-compare-mount" />
              </section>
              <section className="blk" id="swing-pattern" hidden aria-labelledby="swing-pattern-title">
                <h2 className="display h2" id="swing-pattern-title">Your <span className="red-word">pattern</span></h2>
                <p className="sub">A habit across your recent swings.</p>
                <div id="swing-pattern-mount" />
              </section>
              {/* drills */}
              <section className="blk" id="drills" aria-labelledby="drills-title">
                <h2 className="display h2" id="drills-title">Fix-it <span className="red-word">drills</span></h2>
                <p className="sub">Targeted reps for your swing.</p>
              </section>
            </div>
          </main>
        </div>
      </div>
      
    </>
  );
}

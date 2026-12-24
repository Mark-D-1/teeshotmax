// @ts-nocheck
/* eslint-disable */
/* Auto-generated from content/m/coaching.html. Do not edit by hand; run npm run generate. */
import React from "react";

export default function MCoachingContent() {
  return (
    <>
      <div>
        <svg width={0} height={0} style={{position: 'absolute'}} aria-hidden="true">
          <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></symbol>
          <symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></symbol>
          <symbol id="i-left" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-right" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-down" viewBox="0 0 24 24"><path d="M12 4v15M6 13l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-pause" viewBox="0 0 24 24"><path d="M7 4.5h3.5v15H7zM13.5 4.5H17v15h-3.5z" fill="currentColor" /></symbol>
          <symbol id="i-tri" viewBox="0 0 24 24"><path d="M7 4.5l13 7.5-13 7.5z" fill="currentColor" /></symbol>
          <symbol id="i-full" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-golfer" viewBox="0 0 48 48"><circle cx={26} cy={8} r="4.5" fill="none" stroke="currentColor" strokeWidth="2.5" /><path d="M25 13l-3 13 4 8-2 11M22 26l-6 19M24 16l-8 8 18 14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-video" viewBox="0 0 24 24"><rect x={3} y={5} width={18} height={14} rx={3} fill="none" stroke="currentColor" strokeWidth={2} /><path d="M10.5 9.5v5l4-2.5z" fill="currentColor" /></symbol>
          <symbol id="i-play" viewBox="0 0 24 24"><circle cx={12} cy={12} r={9} fill="none" stroke="currentColor" strokeWidth={2} /><path d="M10 8.5v7l6-3.5z" fill="currentColor" /></symbol>
          <symbol id="i-board" viewBox="0 0 24 24"><path d="M5 20V11M12 20V5M19 20v-6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></symbol>
        </svg>
        <div className="app">
          <header className="head">
            <a href="/m/" aria-label="TeeShot.ai home"><img src="/media/logo-original-dark.png" alt="TeeShot.ai" width={640} height={118} /></a>
            <button className="icon-btn" type="button" id="open-menu" aria-label="Open menu" aria-expanded="false" aria-controls="drawer"><svg aria-hidden="true"><use href="#i-menu" /></svg></button>
          </header>
          <main>
            <a className="back" href="/m/shot-result"><svg aria-hidden="true"><use href="#i-left" /></svg>Back to shot result</a>
            <p className="chy"><span>AI Coach</span><span>Ready</span></p>
            <h1 className="display">AI <span className="red-word">coaching</span></h1>
            {/* score */}
            <section className="score" aria-label="Swing score">
              <div className="score-top">
                <div className="ring" role="img" aria-label="Swing score 64 out of 100">
                  <svg viewBox="0 0 92 92" aria-hidden="true"><circle cx={46} cy={46} r={39} fill="none" stroke="#24472F" strokeWidth={8} /><circle cx={46} cy={46} r={39} fill="none" stroke="#FFE14D" strokeWidth={8} strokeLinecap="round" strokeDasharray="156.83 245.04" /></svg>
                  <b aria-hidden="true">64</b>
                </div>
                <div>
                  <small>Swing score</small>
                  <span className="of">64 out of 100</span>
                  <span className="band-pill">Mid</span>
                </div>
              </div>
              <div className="scale" aria-hidden="true">
                <div className="scale-bar"><i /><i className="on" /><i /></div>
                <span className="marker" style={{left: '64%'}} />
                <div className="scale-lbl"><span>Developing</span><span className="on">Mid 45–69</span><span>High 70+</span></div>
              </div>
              <ul className="chips" aria-label="Key areas">
                <li>Setup · <b>Work on</b></li><li>Takeaway · <b>Work on</b></li><li>Backswing · <b>Work on</b></li>
              </ul>
            </section>
            {/* step by step */}
            <section className="blk" id="steps" aria-labelledby="steps-title">
              <p className="eyebrow">Your swing in 5 steps</p>
              <h2 className="display h2" id="steps-title">Step by <span className="red-word">step</span></h2>
              <div className="vid" id="steps-vid">
                <video id="sv" src="/media/coach-steps.mp4" poster="/media/coach-steps.jpg" muted loop playsInline preload="metadata" aria-label="AI coaching video of your swing, in 5 steps" />
                <div className="vbar">
                  <button className="vbtn" type="button" id="sv-play" aria-label="Play video"><svg aria-hidden="true"><use href="#i-tri" /></svg></button>
                  <div className="segs" id="segs" />
                  <button className="vbtn" type="button" id="sv-full" aria-label="Full screen"><svg aria-hidden="true"><use href="#i-full" /></svg></button>
                </div>
              </div>
              <div className="steps-rail" id="rail" role="tablist" aria-label="Swing steps" />
              <article className="tip" id="tip" role="tabpanel" aria-live="polite">
                <div className="tip-top"><span className="kind" id="tip-kind">Work on</span><span className="count" id="tip-count">Step 1 of 5</span></div>
                <h3 className="display" id="tip-title">Setup</h3>
                <p id="tip-cue">Stand tall, then tip from the hips and let arms hang</p>
              </article>
              <div className="nav3">
                <button className="sq" type="button" id="prev" aria-label="Previous step"><svg aria-hidden="true"><use href="#i-left" /></svg></button>
                <a className="btn btn-red" href="#trace">See the fix <svg aria-hidden="true"><use href="#i-down" /></svg></a>
                <button className="sq" type="button" id="next" aria-label="Next step"><svg aria-hidden="true"><use href="#i-right" /></svg></button>
              </div>
            </section>
            {/* you vs pro */}
            <section className="blk" id="vs" aria-labelledby="vs-title">
              <h2 className="display h2" id="vs-title">You <span className="red-word">vs</span> pro</h2>
              <p className="sub">Your key positions next to a tour pro.</p>
              <div className="vs-wrap">
                <div className="vs">
                  <figure className="side" style={{margin: 0}}><img src="/media/you-setup.jpg" alt="You at setup" width={450} height={600} loading="lazy" /><figcaption className="chy"><span>You</span><span>Setup</span></figcaption></figure>
                  <div className="side pro"><svg aria-hidden="true"><use href="#i-golfer" /></svg><b>Pro · Setup</b><small>The tour pro reference shows here when it is ready.</small></div>
                </div>
                <span className="vs-badge" aria-hidden="true">VS</span>
              </div>
              <div className="pos-cap"><b>Setup</b><span>Position 1 of 1</span></div>
              <p>Compare your setup to a tour pro reference.</p>
            </section>
            {/* swing trace */}
            <section className="blk" id="trace" aria-labelledby="trace-title">
              <h2 className="display h2" id="trace-title">Swing <span className="red-word">trace</span></h2>
              <p className="sub">Your club path traced through the swing, with what our AI coach saw in it.</p>
              <div className="vid">
                <video id="tv" src="/media/swing-trace.mp4" poster="/media/swing-trace.jpg" muted loop playsInline preload="metadata" aria-label="Swing trace video: your club path drawn through the swing" />
                <div className="vbar">
                  <button className="vbtn" type="button" id="tv-play" aria-label="Play video"><svg aria-hidden="true"><use href="#i-tri" /></svg></button>
                  <div className="track"><i id="tv-bar" /></div>
                  <button className="vbtn" type="button" id="tv-full" aria-label="Full screen"><svg aria-hidden="true"><use href="#i-full" /></svg></button>
                </div>
              </div>
              <div className="legend" aria-hidden="true"><span><i style={{background: '#F5E04A'}} />Going back</span><span><i style={{background: '#E8452F'}} />Coming down</span></div>
              <div className="saw">
                <p className="eyebrow" style={{margin: 0}}>What our coach saw</p>
                <p>The big thing this time: your arms and club are firing before your hips and chest have done their job. Your balance, posture and coil behind the ball are solid, and that gives you a good base to build on.</p>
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
              <article className="drill">
                <img src="/media/you-setup.jpg" alt="" width={450} height={600} loading="lazy" />
                <div>
                  <p className="eyebrow" style={{margin: 0}}>Drill 1 of 1</p>
                  <b>Practice tip</b>
                  <ol><li>Review your tips above and hit a few focused reps.</li></ol>
                </div>
              </article>
            </section>
          </main>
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

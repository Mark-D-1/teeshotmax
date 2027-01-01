// @ts-nocheck
/* eslint-disable */
/* Auto-generated from content/web/coaching.html. Do not edit by hand; run npm run generate. */
import React from "react";

export default function WebCoachingContent() {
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
        <svg width={0} height={0} style={{position: 'absolute'}} aria-hidden="true">
          <symbol id="i-arrow" viewBox="0 0 20 20"><path d="M3.5 10h12M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-check" viewBox="0 0 16 16"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-x" viewBox="0 0 14 14"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth={2} strokeLinecap="round" /></symbol>
          <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></symbol>
        </svg>
        <a className="sr-only" href="#main">Skip to content</a>
        <header className="site-head" id="top">
          <div className="head-inner">
            <a className="brand" href="/web/" aria-label="TeeShot.ai home"><img src="/media/logo-original-dark.png" alt="TeeShot.ai" width={640} height={118} /></a>
            <nav className="main-nav" aria-label="Main">
              <a data-nav="HowToPlay" href="/web/how-to-play">How to play</a>
              <a data-nav="Games" href="/web/how-to-play#games">Games</a>
              <a data-nav="FindCourse" href="/web/find-course">Find a Course</a>
              <a data-nav="Leaderboard" href="/web/leaderboard">Leaderboard</a>
              <a data-nav="ForCourses" href="/web/for-courses">For Courses</a>
            </nav>
            <div className="head-actions">
              <a className="who" href="/web/my-swings"><span className="av" aria-hidden="true">A</span>Alex M</a>
              <a className="btn btn-red btn-sm" href="/web/play">Play <svg className="i" aria-hidden="true"><use href="#i-arrow" /></svg></a>
              <a className="btn btn-red btn-sm btn-play-sm" href="/web/play">Play <svg className="i" aria-hidden="true"><use href="#i-arrow" /></svg></a>
              <button className="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="drawer"><svg aria-hidden="true"><use href="#i-menu" /></svg></button>
            </div>
          </div>
        </header>
        <div className="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="drawer-scrim" data-close="" />
          <aside className="drawer-panel">
            <div className="drawer-top">
              <img src="/media/logo-original-dark.png" alt="TeeShot.ai" style={{height: 22, width: 'auto'}} />
              <button className="round" type="button" aria-label="Close menu" data-close=""><svg aria-hidden="true"><use href="#i-x" /></svg></button>
            </div>
            <div className="guest"><span className="guest-badge" aria-hidden="true">A</span><div><strong>Alex M</strong><span>Signed in</span></div></div>
            <nav aria-label="Menu">
              <a data-nav="Play" href="/web/play">Play</a>
              <a data-nav="MySwings" href="/web/my-swings">My Swings</a>
              <a href="/web/my-wins">My Wins</a>
              <a data-nav="HowToPlay" href="/web/how-to-play">How to play</a>
              <a data-nav="FindCourse" href="/web/find-course">Find a Course</a>
              <a data-nav="Leaderboard" href="/web/leaderboard">Leaderboard</a>
              <a data-nav="Coaching" aria-current="page" href="/web/coaching">AI Coaching</a>
              <a data-nav="ForCourses" href="/web/for-courses">For Golf Courses</a>
              <a data-nav="Support" href="/web/support">Support</a>
            </nav>
            <a className="btn btn-red" href="/web/play">Play</a>
          </aside>
        </div>
        <main id="main">
          <div className="co">
            <div className="wrap">
              <a className="back" href="/web/shot-result"><svg aria-hidden="true"><use href="#i-left" /></svg>Back to shot result</a>
              <div className="co-top">
                <div>
                  <p className="chy"><span>AI Coach</span><span id="coach-status" /></p>
                  <h1 className="display page-h1">AI <span className="red-word">coaching</span></h1>
                </div>
                {/* score */}
                <section className="panel score" aria-label="Swing score" hidden>
                  <div className="score-top">
                    <div className="ring" role="img" aria-label="Swing score">
                      <svg viewBox="0 0 92 92" aria-hidden="true"><circle cx={46} cy={46} r={39} fill="none" stroke="#24472F" strokeWidth={8} /><circle cx={46} cy={46} r={39} fill="none" stroke="#FFE14D" strokeWidth={8} strokeLinecap="round" strokeDasharray="0 245.04" /></svg>
                      <b aria-hidden="true" />
                    </div>
                    <div>
                      <small>Swing score</small>
                      <span className="of" />
                      <span className="band-pill" />
                    </div>
                  </div>
                  <div className="scale" aria-hidden="true">
                    <div className="scale-bar"><i /><i /><i /></div>
                    <span className="marker" style={{left: 0}} />
                    <div className="scale-lbl"><span>Developing</span><span>Mid 45–69</span><span>High 70+</span></div>
                  </div>
                  <ul className="chips" aria-label="Key areas" hidden />
                </section>
              </div>
              <div id="coach-skel" role="status" aria-label="Loading your coaching">
                <div className="coach-skel-grid" aria-hidden="true"><div className="ts-shimmer" /><div className="ts-shimmer" /></div>
              </div>
              <div id="coach-data" hidden>
                <section className="coach-wait" id="coach-wait" hidden role="status"><b /><p /></section>
                <section id="fix-first" hidden aria-labelledby="fix-first-title" />
                <div className="shot-advice">
                  <section className="panel blk" id="land-closer" hidden aria-labelledby="land-closer-title">
                    <h2 className="display ph" id="land-closer-title">How to land it closer</h2>
                    <div id="land-closer-mount" />
                  </section>
                  <section className="panel blk" id="shot-review" hidden aria-labelledby="shot-review-title">
                    <h2 className="display ph" id="shot-review-title">Shot <span className="red-word">review</span></h2>
                    <p className="sub">What your ball and body did on this shot.</p>
                    <div id="shot-review-mount" />
                  </section>
                </div>
                <div className="dash">
                  {/* step by step */}
                  <section className="panel blk" id="steps" aria-labelledby="steps-title">
                    <p className="kick">Your swing coaching</p>
                    <h2 className="display ph" id="steps-title">Step by <span className="red-word">step</span></h2>
                    <div className="split">
                      <div className="vid" id="steps-vid">
                        <video id="sv" muted loop playsInline preload="metadata" aria-label="AI coaching video of your swing" />
                        <div className="vbar">
                          <button className="vbtn" type="button" id="sv-play" aria-label="Play video"><svg aria-hidden="true"><use href="#i-tri" /></svg></button>
                          <div className="segs" id="segs" />
                          <button className="vbtn" type="button" id="sv-full" aria-label="Full screen"><svg aria-hidden="true"><use href="#i-full" /></svg></button>
                        </div>
                      </div>
                      <div className="side">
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
                      </div>
                    </div>
                  </section>
                  {/* swing trace */}
                  <section className="panel blk" id="trace" aria-labelledby="trace-title">
                    <h2 className="display ph" id="trace-title">Swing <span className="red-word">trace</span></h2>
                    <p className="sub">Your club path traced through the swing, with what our AI coach saw in it.</p>
                    <div className="split">
                      <div className="vid">
                        <video id="tv" muted loop playsInline preload="metadata" aria-label="Swing trace video: your club path drawn through the swing" />
                        <div className="vbar">
                          <button className="vbtn" type="button" id="tv-play" aria-label="Play video"><svg aria-hidden="true"><use href="#i-tri" /></svg></button>
                          <div className="track"><i id="tv-bar" /></div>
                          <button className="vbtn" type="button" id="tv-full" aria-label="Full screen"><svg aria-hidden="true"><use href="#i-full" /></svg></button>
                        </div>
                      </div>
                      <div className="side">
                        <div className="legend" aria-hidden="true"><span><i style={{background: '#F5E04A'}} />Going back</span><span><i style={{background: '#E8452F'}} />Coming down</span></div>
                        <div className="saw">
                          <p className="kick">What our coach saw</p>
                          <p />
                        </div>
                      </div>
                    </div>
                  </section>
                  <section className="panel blk" id="swing-compare" hidden aria-labelledby="swing-compare-title">
                    <h2 className="display ph" id="swing-compare-title">Your swing, <span className="red-word">compared</span></h2>
                    <p className="sub">Pictures from your swing with lines that show what to fix or what you did well.</p>
                    <div id="swing-compare-mount" />
                  </section>
                  <section className="panel blk" id="swing-pattern" hidden aria-labelledby="swing-pattern-title">
                    <h2 className="display ph" id="swing-pattern-title">Your <span className="red-word">pattern</span></h2>
                    <p className="sub">A habit across your recent swings.</p>
                    <div id="swing-pattern-mount" />
                  </section>
                  {/* drills */}
                  <section className="panel blk" id="drills" aria-labelledby="drills-title">
                    <h2 className="display ph" id="drills-title">Fix-it <span className="red-word">drills</span></h2>
                    <p className="sub">Targeted reps for your swing.</p>
                  </section>
                </div>
              </div>
            </div>
          </div>
        </main>
        <footer className="site-foot">
          <div className="wrap">
            <div className="foot-grid">
              <div className="foot-brand"><img src="/media/logo-original-dark.png" alt="TeeShot.ai" width={640} height={118} loading="lazy" /></div>
              <div className="foot-col"><h4>Play</h4><ul>
                  <li><a href="/web/how-to-play">How to play</a></li>
                  <li><a href="/web/how-to-play#games">Games</a></li>
                  <li><a href="/web/find-course">Find a Course</a></li>
                  <li><a href="/web/leaderboard">Leaderboard</a></li></ul></div>
              <div className="foot-col"><h4>Your account</h4><ul>
                  <li><a href="/web/my-swings">My Swings</a></li>
                  <li><a href="/web/my-wins">My Wins</a></li>
                  <li><a href="/web/coaching">AI Coaching</a></li>
                  <li><a href="/web/login">Log in</a></li></ul></div>
              <div className="foot-col"><h4>Partners</h4><ul>
                  <li><a href="/web/for-courses">For Golf Courses</a></li>
                  <li><a href="/web/for-courses">For Tournaments</a></li>
                  <li><a href="/portal/">Course Portal</a></li></ul></div>
              <div className="foot-col"><h4>Legal</h4><ul>
                  <li><a href="/web/support">Help &amp; Support</a></li>
                  <li><a href="#">Terms &amp; Conditions</a></li>
                  <li><a href="#">Privacy Policy</a></li></ul></div>
            </div>
            <p className="foot-base">© 2026 TeeShot.ai. Patent pending. Players must be 16+.</p>
          </div>
        </footer>
      </div>
      
    </>
  );
}

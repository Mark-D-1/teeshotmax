// @ts-nocheck
/* eslint-disable */
/* Auto-generated from content/m/leaderboard.html. Do not edit by hand; run npm run generate. */
import React from "react";

export default function MLeaderboardContent() {
  return (
    <>
      <div>
        <svg width={0} height={0} style={{position: 'absolute'}} aria-hidden="true">
          <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></symbol>
          <symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></symbol>
          <symbol id="i-arrow" viewBox="0 0 20 20"><path d="M3.5 10h12M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-chev-l" viewBox="0 0 24 24"><path d="M15 5.5L8.5 12l6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-chev-r" viewBox="0 0 24 24"><path d="M9 5.5l6.5 6.5L9 18.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-chev-d" viewBox="0 0 24 24"><path d="M5.5 9l6.5 6.5L18.5 9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-tri" viewBox="0 0 24 24"><path d="M6 3.5v17l14-8.5z" fill="currentColor" /></symbol>
          <symbol id="i-flag" viewBox="0 0 24 24"><path d="M7 21.5V2.5" stroke="currentColor" strokeWidth={2} strokeLinecap="round" /><path d="M7.9 2.9L18.5 7.2 7.9 11.5z" fill="currentColor" /></symbol>
          <symbol id="i-flag-w" viewBox="0 0 24 24"><path d="M7 21.5V2.5" stroke="#fff" strokeWidth={2} strokeLinecap="round" /><path d="M7.9 2.9L18.5 7.2 7.9 11.5z" fill="#fff" /></symbol>
          <symbol id="i-cal" viewBox="0 0 24 24"><rect x={3} y="4.5" width={18} height="16.5" rx="2.5" fill="none" stroke="currentColor" strokeWidth={2} /><path d="M16 2.5v4M8 2.5v4M3 10h18" stroke="currentColor" strokeWidth={2} strokeLinecap="round" /></symbol>
          <symbol id="i-bell" viewBox="0 0 24 24"><path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" /><path d="M10 20a2 2 0 0 0 4 0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></symbol>
          <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" /><path d="M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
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
            <h1 className="display">Leader<span className="red-word">board</span></h1>
            <p className="sub">Winners &amp; leaders verified by AI.</p>
            <div className="games" role="tablist" aria-label="Game">
              <button type="button" role="tab" id="t-hio" aria-controls="p-hio" aria-selected="false" tabIndex={-1}><b>Hole-in-One</b><small>All courses</small></button>
              <button type="button" role="tab" id="t-ctp" aria-controls="p-ctp" aria-selected="true"><b>Closest to Pin</b><small>Daily · by course</small></button>
              <button type="button" role="tab" id="t-putt" aria-controls="p-putt" aria-selected="false" tabIndex={-1}><b>Longest Putt</b><small>Coming soon</small></button>
            </div>
            {/* Closest to Pin */}
            <section id="p-ctp" role="tabpanel" aria-labelledby="t-ctp">
              <div className="course">
                <span className="course-pin" aria-hidden="true"><svg><use href="#i-flag-w" /></svg></span>
                <div className="course-txt"><b>Glen Eagle Golf Club</b><small>Bolton, Ontario</small></div>
                <button className="change" type="button" id="open-course" aria-haspopup="dialog">Change</button>
              </div>
              <p className="for">Results for <b id="day-cap">Thu, Dec 3, 2026</b></p>
              <div className="dayrow">
                <div className="days" id="days" role="group" aria-label="Contest days" />
                <button className="bymonth" type="button" id="open-month" aria-haspopup="dialog"><svg aria-hidden="true"><use href="#i-cal" /></svg>By<br />month</button>
              </div>
              <p className="played"><i aria-hidden="true" />Days you played</p>
              <button className="lead" type="button" id="lead" />
              <div className="rhead"><b>Full ranking</b><small id="rank-cap" /></div>
              <ol className="rank" id="rank" />
              <button className="more" type="button" id="more" aria-expanded="false" aria-controls="rank" hidden />
            </section>
            {/* Hole in One */}
            <section id="p-hio" role="tabpanel" aria-labelledby="t-hio" hidden>
              <div className="jack">
                <div className="banner" aria-hidden="true"><div className="chyron"><span>Jackpot · up to</span><span>$1M</span></div></div>
                <div className="jack-body">
                  <span className="eyebrow">Hole-in-One · All courses</span>
                  <h2 className="display">Ace it. Win <span className="red-word">400×</span> your entry.</h2>
                  <p>Enter <b>$20 to $2,500</b> before you swing. Sink it from the tee and win 400× that, up to <b>$1,000,000</b>.</p>
                  <div className="pays">
                    <div><small>Enter $20</small><b className="num">$8,000</b></div>
                    <div><small>Enter $100</small><b className="num">$40,000</b></div>
                    <div><small>Enter $2,500</small><b className="num">$1,000,000</b></div>
                  </div>
                </div>
              </div>
              <div className="noace">
                <span className="flag" aria-hidden="true"><svg><use href="#i-flag" /></svg></span>
                <span><b>No aces yet</b><small>The first verified ace goes here.</small></span>
              </div>
              <div className="rhead"><b>Closest calls</b><small>Best tee shots on record</small></div>
              <ol className="rank calls" id="calls" />
            </section>
            {/* Longest Putt */}
            <section id="p-putt" role="tabpanel" aria-labelledby="t-putt" hidden>
              <div className="putt">
                <img src="/media/game-longest-putt.jpg" alt="Ball rolling toward the cup" width={240} height={240} />
                <div>
                  <span className="eyebrow">Daily · by course</span>
                  <h2 className="display">Longest <span className="red-word">Putt</span></h2>
                  <p>Drain the long one. A new game is on the way. We'll tell you when it opens.</p>
                  <button className="notify" type="button" id="notify" aria-pressed="false"><svg aria-hidden="true"><use href="#i-bell" /></svg><span>Notify me</span></button>
                </div>
              </div>
              <p className="soon-note">More games coming soon.</p>
            </section>
            <p className="fair" id="fair"><svg aria-hidden="true"><use href="#i-shield" /></svg><span><b>Fair play.</b> Every shot is filmed and measured by TeeShot AI from where the ball stops to the cup. Flagged shots are reviewed by staff. Daily winners are announced at the end of the day, 11:30 PM Eastern. Ties are shared by the winners.</span></p>
            <a className="btn-wide" href="/m/play">Play <svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
          </main>
          <nav className="tabs" aria-label="App">
            <a href="/m/play"><svg aria-hidden="true"><use href="#i-play" /></svg>Play</a>
            <a href="/m/my-swings"><svg aria-hidden="true"><use href="#i-video" /></svg>Swings</a>
            <a href="/m/leaderboard" aria-current="page"><svg aria-hidden="true"><use href="#i-board" /></svg>Leaderboard</a>
          </nav>
        </div>
        {/* shot */}
        <div className="sheet" id="shot-sheet" role="dialog" aria-modal="true" aria-labelledby="shot-name">
          <div className="scrim" data-close="" />
          <div className="panel" id="shot-panel" />
        </div>
        {/* month picker */}
        <div className="sheet" id="month-sheet" role="dialog" aria-modal="true" aria-labelledby="month-title">
          <div className="scrim" data-close="" />
          <div className="panel">
            <div className="grab" aria-hidden="true" />
            <div id="month-body" />
            <button className="btn-wide" type="button" id="latest-btn">Jump to latest</button>
            <button className="btn-quiet" type="button" data-close="">Close</button>
          </div>
        </div>
        {/* course picker */}
        <div className="sheet" id="course-sheet" role="dialog" aria-modal="true" aria-labelledby="course-title">
          <div className="scrim" data-close="" />
          <div className="panel">
            <div className="grab" aria-hidden="true" />
            <h2 className="display" id="course-title">Choose your course</h2>
            <button className="opt" type="button" data-close=""><span><b>Glen Eagle Golf Club</b><small>Bolton, Ontario</small></span><span className="def">Default</span></button>
            <p className="soon">Others coming soon</p>
            <button className="btn-quiet" type="button" data-close="">Close</button>
          </div>
        </div>
        {/* menu */}
        <div className="sheet drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="scrim" data-close="" />
          <div className="panel">
            <div className="top"><button className="icon-btn" type="button" aria-label="Close menu" data-close=""><svg aria-hidden="true"><use href="#i-x" /></svg></button></div>
            <div className="who"><span className="av" aria-hidden="true">A</span><span><b>Alex M</b><small>Signed in</small></span></div>
            <nav aria-label="Menu">
              <a href="/m/play">Play</a><a href="/m/my-swings">My Swings</a><a href="/m/my-wins">My Wins</a><a href="/m/how-to-play">How to play</a><a href="/m/find-course">Find a Course</a><a href="/m/leaderboard" aria-current="page">Leaderboard</a><a href="/m/support">Support</a><a className="out" href="/m/login">Log out</a>
            </nav>
          </div>
        </div>
      </div>
      
    </>
  );
}

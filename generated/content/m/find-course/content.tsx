// @ts-nocheck
/* eslint-disable */
/* Auto-generated from content/m/find-course.html. Do not edit by hand; run npm run generate. */
import React from "react";

export default function MFindCourseContent() {
  return (
    <>
      <div>
        <svg width={0} height={0} style={{position: 'absolute'}} aria-hidden="true">
          <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></symbol>
          <symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></symbol>
          <symbol id="i-arrow" viewBox="0 0 20 20"><path d="M3.5 10h12M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.4" /><path d="M15.5 15.5L21 21" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></symbol>
          <symbol id="i-locate" viewBox="0 0 24 24"><circle cx={12} cy={12} r={7} fill="none" stroke="currentColor" strokeWidth="2.2" /><circle cx={12} cy={12} r="2.6" fill="currentColor" /><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></symbol>
          <symbol id="i-flag-w" viewBox="0 0 24 24"><path d="M7 21.5V2.5" stroke="#fff" strokeWidth={2} strokeLinecap="round" /><path d="M7.9 2.9L18.5 7.2 7.9 11.5z" fill="#fff" /></symbol>
          <symbol id="i-dir" viewBox="0 0 24 24"><path d="M12 2.5l9.5 9.5-9.5 9.5L2.5 12z" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" /><path d="M9 14v-2.5a1.5 1.5 0 0 1 1.5-1.5H15M13 8l2 2-2 2" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-live" viewBox="0 0 24 24"><circle cx={12} cy={12} r={4} fill="currentColor" /><path d="M6.3 6.3a8 8 0 0 0 0 11.4M17.7 6.3a8 8 0 0 1 0 11.4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></symbol>
          <symbol id="i-check" viewBox="0 0 24 24"><circle cx={12} cy={12} r="9.5" fill="none" stroke="currentColor" strokeWidth={2} /><path d="M7.5 12.3l3 3 6-6.3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-bell" viewBox="0 0 24 24"><path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" /><path d="M10 20a2 2 0 0 0 4 0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></symbol>
        </svg>
        <div className="app">
          <header className="head">
            <a className="logo" href="/m/" aria-label="TeeShot.ai home"><img src="/media/logo-original-dark.png" alt="TeeShot.ai" width={640} height={118} /></a>
            <a className="head-play" href="/m/play">Play <svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
            <button className="icon-btn" type="button" id="open-menu" aria-label="Open menu" aria-expanded="false" aria-controls="drawer"><svg aria-hidden="true"><use href="#i-menu" /></svg></button>
          </header>
          <main>
            <h1 className="display">Find a <span className="red-word">course</span></h1>
            <p className="sub">Find courses where you can play.</p>
            <form className="search" id="search" role="search">
              <label className="field"><svg aria-hidden="true"><use href="#i-search" /></svg><input type="search" id="q" placeholder="Search city or zip" aria-label="Search city or zip" autoComplete="address-level2" enterKeyHint="search" /></label>
              <button className="locate" type="button" id="locate" aria-label="Use my location"><svg aria-hidden="true"><use href="#i-locate" /></svg></button>
            </form>
            <p className="status" id="status" role="status" />
            <div className="chips" role="group" aria-label="Show courses">
              <button type="button" id="f-near" aria-pressed="true"><svg aria-hidden="true"><use href="#i-locate" /></svg>Near me</button>
              <button type="button" id="f-open" aria-pressed="false"><svg aria-hidden="true"><use href="#i-live" /></svg>Open now</button>
            </div>
            <div className="map" id="map" role="img" aria-label="Map of southern Ontario with Glen Eagle Golf Club marked as a live course, northwest of Toronto">
              <img src="/media/course-map.jpg" alt="" width={1280} height={640} />
              <span className="pin" style={{left: '34.4%', top: '50%'}}><svg viewBox="0 0 32 42" aria-hidden="true"><path fill="#FFE14D" d="M16 0C7.2 0 0 7.2 0 16c0 11.5 16 26 16 26s16-14.5 16-26C32 7.2 24.8 0 16 0z" /><path d="M13 7.5v15" stroke="#fff" strokeWidth={2} strokeLinecap="round" /><path d="M13.8 7.8l7.4 3-7.4 3z" fill="#fff" /></svg></span>
              <span className="pin-label" style={{left: '34.4%', top: '50%'}} aria-hidden="true"><span><i />Live</span><span>Glen Eagle GC</span></span>
              <span className="you-dot" id="you-dot" hidden />
              <span className="legend" aria-hidden="true"><i />Live course</span>
              <span className="attrib">© OpenStreetMap contributors</span>
            </div>
            <p className="count" id="count">1 course</p>
            <div className="list" id="list">
              <article className="cc sel" data-name="glen eagle golf club caledon on bolton ontario" data-live={1}>
                <button className="cc-main" type="button" aria-label="Show Glen Eagle Golf Club on the map">
                  <span className="cc-ic" aria-hidden="true"><svg><use href="#i-flag-w" /></svg></span>
                  <span>
                    <span className="cc-name">Glen Eagle Golf Club</span>
                    <span className="cc-meta">Caledon, ON<span id="miles" /></span>
                    <span className="cc-row"><span className="live"><i aria-hidden="true" />Live</span><span className="hole">Hole 6 · Par 3 open</span></span>
                  </span>
                </button>
                <div className="cc-act">
                  <a className="btn btn-red" href="/m/play">Play here <svg aria-hidden="true"><use href="#i-arrow" /></svg></a>
                  <a className="btn btn-line" href="https://www.google.com/maps/search/?api=1&query=Glen%20Eagle%20Golf%20Club%2C%20Caledon%2C%20ON" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-dir" /></svg>Directions</a>
                </div>
              </article>
            </div>
            <div className="empty" id="empty" hidden><b>No courses match that search.</b><p>Try another city or zip, or ask us to text you when one opens near you.</p></div>
            <section className="notify" aria-labelledby="n-title">
              <h2 className="display" id="n-title">No course <span className="red-word">near you?</span></h2>
              <p>Tell us where you play and we will text you when a new course is active.</p>
              <form className="nform" id="nform">
                <label className="field"><svg aria-hidden="true"><use href="#i-locate" /></svg><input type="text" id="where" placeholder="Your city or zip" aria-label="Your city or zip" required autoComplete="address-level2" /></label>
                <button className="btn btn-red" type="submit"><svg aria-hidden="true"><use href="#i-bell" /></svg>Notify me</button>
              </form>
              <p className="done" id="done" role="status" hidden><svg aria-hidden="true"><use href="#i-check" /></svg><span>You are on the list. We will text you when a course near you goes live.</span></p>
            </section>
          </main>
          <footer className="foot">
            <a className="brand" href="/m/" aria-label="TeeShot.ai home"><img src="/media/logo-original-dark.png" alt="TeeShot.ai" width={640} height={118} loading="lazy" /></a>
            <div className="foot-grid">
              <div><h4>Play</h4><ul>
                  <li><a href="/m/how-to-play">How to play</a></li>
                  <li><a href="/m/how-to-play">Games</a></li>
                  <li><a href="/m/find-course" aria-current="page">Find a Course</a></li>
                  <li><a href="/m/leaderboard">Leaderboard</a></li></ul></div>
              <div><h4>Partners</h4><ul>
                  <li><a href="/m/for-courses">For Golf Courses</a></li>
                  <li><a href="/m/for-courses">For Tournaments</a></li>
                  <li><a href="/portal/">Course Portal</a></li></ul></div>
              <div><h4>Your account</h4><ul>
                  <li><a href="/m/my-swings">My Swings</a></li>
                  <li><a href="/m/my-wins">My Wins</a></li>
                  <li><a href="/m/login">Account</a></li></ul></div>
              <div><h4>Legal</h4><ul>
                  <li><a href="/m/support">Help &amp; Support</a></li>
                  <li><a href="#">Terms &amp; Conditions</a></li>
                  <li><a href="#">Privacy Policy</a></li></ul></div>
            </div>
            <p className="foot-base">© 2026 TeeShot.ai. Patent pending. Players must be 16+.</p>
          </footer>
        </div>
        {/* menu */}
        <div className="sheet drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="scrim" data-close="" />
          <div className="panel">
            <div className="top"><button className="icon-btn" type="button" aria-label="Close menu" data-close=""><svg aria-hidden="true"><use href="#i-x" /></svg></button></div>
            <div className="who"><span className="av" aria-hidden="true">A</span><span><b>Alex M</b><small>Signed in</small></span></div>
            <nav aria-label="Menu">
              <a href="/m/play">Play</a><a href="/m/my-swings">My Swings</a><a href="/m/my-wins">My Wins</a><a href="/m/how-to-play">How to play</a><a href="/m/find-course" aria-current="page">Find a Course</a><a href="/m/leaderboard">Leaderboard</a><a href="/m/support">Support</a><a className="out" href="/m/login">Log out</a>
            </nav>
          </div>
        </div>
      </div>
      
    </>
  );
}

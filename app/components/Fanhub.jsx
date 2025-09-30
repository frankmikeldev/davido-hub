"use client";
import Link from "next/link";

export default function FanHub() {
  return (
    <section className="py-5 bg-dark text-light">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <h2 className="fw-bold text-warning">🎤 Davido Fan Hub</h2>
          <p className="text-secondary">
            A place for the 30BG to connect, share, and vibe. 
            Join trending polls, fan gists, and discussions!
          </p>
          <div className="d-flex justify-content-center gap-3 mt-3">
            <Link href="/register" className="btn btn-global">Register</Link>
            <Link href="/login" className="btn btn-global">Login</Link>
          </div>
        </div>

        {/* Sections */}
        <div className="row g-4">
          <div className="col-md-6">
            <div className="card bg-black text-light p-4 h-100">
              <h5 className="text-warning">🔥 Trending Topics</h5>
              <p className="small text-secondary">See what 30BG is talking about right now.</p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card bg-black text-light p-4 h-100">
              <h5 className="text-warning">💬 Fan Gist</h5>
              <p className="small text-secondary">Discuss everything Davido with the community.</p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card bg-black text-light p-4 h-100">
              <h5 className="text-warning">🎶 Album Theories</h5>
              <p className="small text-secondary">Share your thoughts on Davido’s albums and best tracks.</p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card bg-black text-light p-4 h-100">
              <h5 className="text-warning">🎤 Concert Experiences</h5>
              <p className="small text-secondary">Tell your story from Davido’s concerts worldwide.</p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card bg-black text-light p-4 h-100">
              <h5 className="text-warning">📝 Favorite Lyrics</h5>
              <p className="small text-secondary">Post and react to your favorite Davido lyrics.</p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card bg-black text-light p-4 h-100">
              <h5 className="text-warning">📊 Fan Polls</h5>
              <p className="small text-secondary">Vote on your favorite collabs, albums, and moments.</p>
            </div>
          </div>
        </div>

        {/* Subscribe */}
        <div className="text-center mt-5">
          <a href="/subscribe" className="btn btn-global">Subscribe for Updates</a>
        </div>
      </div>
    </section>
  );
}

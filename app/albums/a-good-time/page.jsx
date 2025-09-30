"use client";
import Footer from "../../components/Footer";
import VideoCard from "../../components/VideoCard";
import Subscribe from "../../components/Subscribe";


export default function AGoodTime() {
  const tracks = [
    { title: "Intro", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "1 Milli", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Check Am", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Disturbance (ft. Peruzzi)", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "D & G (ft. Summer Walker)", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Get to You", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Risky (ft. Popcaan)", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Sweet in the Middle (ft. Naira Marley, Zlatan, WurlD)", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Fall", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Green Light Riddim", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Big Picture (ft. Gunna, Dremo, A Boogie)", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "One Thing", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Company", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Animashaun (ft. Yonda)", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Blow My Mind (ft. Chris Brown)", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "If", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Assurance", links: { spotify: "#", apple: "#", audiomack: "#" } },
  ];

  const videos = [
    { title: "Risky (ft. Popcaan)", url: "https://www.youtube.com/embed/XXXXXXXX" },
    { title: "Blow My Mind (ft. Chris Brown)", url: "https://www.youtube.com/embed/XXXXXXXX" },
    { title: "Fall", url: "https://www.youtube.com/embed/XXXXXXXX" },
        { title: "Fall", url: "https://www.youtube.com/embed/XXXXXXXX" },

  ];

  return (
    <section className="py-5 bg-dark text-light">
      <div className="container">
        <div className="row align-items-center mb-5">
          <div className="col-md-5 text-center">
            <img src="/album-agoodtime.jpeg" alt="A Good Time" className="img-fluid rounded shadow mb-3" style={{ maxHeight: "350px" }} />
          </div>
          <div className="col-md-7">
            <h2 className="fw-bold mb-3" style={{ color: "#E6B800" }}>A Good Time (2019)</h2>
            <p><em>Featuring global hits like <span style={{ color: "#E6B800" }}>Fall</span>, <span style={{ color: "#E6B800" }}>Risky</span>, and <span style={{ color: "#E6B800" }}>Blow My Mind</span>.</em></p>
          </div>
        </div>

        <h4 style={{ color: "#E6B800" }}>Tracklist</h4>
        <ul className="list-group list-group-flush mb-4">
          {tracks.map((track, i) => (
            <li key={i} className="list-group-item bg-dark text-light d-flex justify-content-between align-items-center">
              <span>🎵 {track.title}</span>
              <div className="d-flex gap-1">
                <a href={track.links.spotify} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-success py-0 px-2">Spotify</a>
                <a href={track.links.apple} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-danger py-0 px-2">Apple</a>
                <a href={track.links.audiomack} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-warning py-0 px-2" style={{ color: "black" }}>Audiomack</a>
              </div>
            </li>
          ))}
        </ul>

        <h4 style={{ color: "#E6B800" }}>Album Credits</h4>
        <p><strong>Label:</strong> DMW / RCA • <strong>Released:</strong> 2019</p>

        <h4 style={{ color: "#E6B800" }}>Album Videos</h4>
        <div className="row g-4 mb-5">
          {videos.map((v, i) => (
            <div key={i} className="col-md-6"><VideoCard url={v.url} caption={v.title} tourName="A Good Time" /></div>
          ))}
        </div>

        <Subscribe />
         <Footer />
      </div>
    </section>
  );
}

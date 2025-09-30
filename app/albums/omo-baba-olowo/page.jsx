"use client";
import Footer from "../../components/Footer";
import VideoCard from "../../components/VideoCard";
import Subscribe from "../../components/Subscribe";


export default function OmoBabaOlowo() {
  const tracks = [
    { title: "All of You", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Back When (ft. Naeto C)", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "New Skul Tinz (ft. Sina Rambo & B-Red)", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Video", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Ekuro", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Down", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "No Visa (ft. Sina Rambo)", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Enter the Center (ft. B-Red)", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Dollars in the Bank (ft. Kayswitch)", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Sade", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Overseas (ft. Sina Rambo)", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Dami Duro", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Bless Me", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Mary Jane", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "For You (ft. 2Baba)", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Feel Alright (ft. Ice Prince)", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Back When Remix", links: { spotify: "#", apple: "#", audiomack: "#" } },
  ];

  const videos = [
    { title: "Back When (ft. Naeto C)", url: "https://www.youtube.com/embed/XXXXXXXX" },
    { title: "Dami Duro", url: "https://www.youtube.com/embed/XXXXXXXX" },
    { title: "Ekuro", url: "https://www.youtube.com/embed/XXXXXXXX" },
        { title: "Ekuro", url: "https://www.youtube.com/embed/XXXXXXXX" },

  ];

  return (
    <section className="py-5 bg-dark text-light">
      <div className="container">
        {/* Header */}
        <div className="row align-items-center mb-5">
          <div className="col-md-5 text-center">
            <img src="/album3.jpeg" alt="Omo Baba Olowo" className="img-fluid rounded shadow mb-3" style={{ maxHeight: "350px" }} />
          </div>
          <div className="col-md-7">
            <h2 className="fw-bold mb-3" style={{ color: "#E6B800" }}>Omo Baba Olowo (2012)</h2>
            <p><em>Davido’s debut studio album featuring hit singles like <span style={{ color: "#E6B800" }}>Dami Duro</span>, <span style={{ color: "#E6B800" }}>Back When</span>, and <span style={{ color: "#E6B800" }}>Ekuro</span>.</em></p>
          </div>
        </div>

        {/* Tracklist */}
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

        {/* Credits */}
        <h4 style={{ color: "#E6B800" }}>Album Credits</h4>
        <p><strong>Label:</strong> HKN Music • <strong>Released:</strong> 2012</p>

        {/* Videos */}
        <h4 style={{ color: "#E6B800" }}>Album Videos</h4>
        <div className="row g-4 mb-5">
          {videos.map((v, i) => (
            <div key={i} className="col-md-6"><VideoCard url={v.url} caption={v.title} tourName="Omo Baba Olowo" /></div>
          ))}
        </div>

        <Subscribe />
         <Footer />
      </div>
    </section>
    
  );
}

"use client";
import Footer from "../../components/Footer";
import VideoCard from "../../components/VideoCard";
import Subscribe from "../../components/Subscribe";


export default function SonOfMercy() {
  const tracks = [
    { title: "Gbagbe Oshi", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Maga 2 Mugu (ft. Simi)", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Coolest Kid in Africa (ft. Nasty C)", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "Return", links: { spotify: "#", apple: "#", audiomack: "#" } },
    { title: "How Long (ft. Tinashe)", links: { spotify: "#", apple: "#", audiomack: "#" } },
  ];

  const videos = [
    { title: "Gbagbe Oshi", url: "https://www.youtube.com/embed/XXXXXXXX" },
    { title: "How Long (ft. Tinashe)", url: "https://www.youtube.com/embed/XXXXXXXX" },

    { title: "Gbagbe Oshi", url: "https://www.youtube.com/embed/XXXXXXXX" },
    { title: "How Long (ft. Tinashe)", url: "https://www.youtube.com/embed/XXXXXXXX" },
  ];

  return (
    <section className="py-5 bg-dark text-light">
      <div className="container">
        {/* Header */}
        <div className="row align-items-center mb-5">
          <div className="col-md-5 text-center">
            <img src="/album-sonofmercy.jpeg" alt="Son of Mercy" className="img-fluid rounded shadow mb-3" style={{ maxHeight: "350px" }} />
          </div>
          <div className="col-md-7">
            <h2 className="fw-bold mb-3" style={{ color: "#E6B800" }}>Son of Mercy (2016)</h2>
            <p><em>Davido’s EP under Sony/RCA Records, featuring <span style={{ color: "#E6B800" }}>Gbagbe Oshi</span> and <span style={{ color: "#E6B800" }}>How Long</span>.</em></p>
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
        <p><strong>Label:</strong> Sony / RCA • <strong>Released:</strong> 2016</p>

        {/* Videos */}
        <h4 style={{ color: "#E6B800" }}>Album Videos</h4>
        <div className="row g-4 mb-5">
          {videos.map((v, i) => (
            <div key={i} className="col-md-6"><VideoCard url={v.url} caption={v.title} tourName="Son of Mercy" /></div>
          ))}
        </div>

        <Subscribe />
         <Footer />
      </div>
    </section>
  );
}

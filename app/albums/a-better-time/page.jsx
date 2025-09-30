"use client";
import Footer from "../../components/Footer";
import VideoCard from "../../components/VideoCard";
import Subscribe from "../../components/Subscribe";

export default function ABetterTime() {
  const albumTitle = "A Better Time";
  const albumYear = 2020;

  const tracks = [
    { title: "FEM", links: { spotify: "https://open.spotify.com/track/4w1lzcaoZ1IC2K5TwjalRP", apple: "#", audiomack: "#" } },
    { title: "Jowo", links: { spotify: "https://open.spotify.com/track/5mXvJQ1iBqfBw7SC7N1zY5", apple: "#", audiomack: "#" } },
    { title: "Something Fishy", links: { spotify: "https://open.spotify.com/track/1XcMqHDD236Ih2hZz1IhLw", apple: "#", audiomack: "#" } },
    { title: "Holy Ground (ft. Nicki Minaj)", links: { spotify: "https://open.spotify.com/track/3RRCqQU7FpC18JNpDutLpt", apple: "#", audiomack: "#" } },
    { title: "Heaven", links: { spotify: "https://open.spotify.com/track/0EoOZxLKf2gr6U45kp7CMx", apple: "#", audiomack: "#" } },
    { title: "Very Special", links: { spotify: "https://open.spotify.com/track/7b1tXZwq8WZ4bMssHZLsMe", apple: "#", audiomack: "#" } },
    { title: "The Best (ft. Mayorkun)", links: { spotify: "https://open.spotify.com/track/1hnr3XgYXvDqDjN5M8JrIo", apple: "#", audiomack: "#" } },
    { title: "Shopping Spree (ft. Chris Brown, Young Thug)", links: { spotify: "https://open.spotify.com/track/2ViwzSUdkGFUT0kek27Kag", apple: "#", audiomack: "#" } },
    { title: "Sunlight", links: { spotify: "https://open.spotify.com/track/1crR6nV9uD6ojta5F5rXeY", apple: "#", audiomack: "#" } },
    { title: "Tanana (ft. Tiwa Savage)", links: { spotify: "https://open.spotify.com/track/1fTZj6A1W2qhLW8LKJc+zZ", apple: "#", audiomack: "#" } },
    { title: "Mebe (ft. Mugeez)", links: { spotify: "https://open.spotify.com/track/1Esrs9Mw7BqFHDdwZ3vFGt", apple: "#", audiomack: "#" } },
    { title: "La La (ft. Ckay)", links: { spotify: "https://open.spotify.com/track/0o7RzjEYkMf2vBLyZ9t9Bk", apple: "#", audiomack: "#" } },
    { title: "So Crazy (ft. Lil Baby)", links: { spotify: "https://open.spotify.com/track/3Cfnmn8Pg0O82hMYTiEomK", apple: "#", audiomack: "#" } },
    { title: "Birthday Cake (ft. Nas, Hit-Boy)", links: { spotify: "https://open.spotify.com/track/6uXkC7S9bSTNJlS8KJt4Xk", apple: "#", audiomack: "#" } },
    { title: "I Got A Friend (ft. Mayorkun, Sho Madjozi)", links: { spotify: "https://open.spotify.com/track/7ysWXavq5y28Fww8ZtTEnr", apple: "#", audiomack: "#" } },
    { title: "Fade (ft. Bella Shmurda)", links: { spotify: "https://open.spotify.com/track/4DZuXuZCaiSCkaF0mwJLtN", apple: "#", audiomack: "#" } },
    { title: "On My Way (ft. Sauti Sol)", links: { spotify: "https://open.spotify.com/track/5ahPgz6JwDwq7n0pPqRulF", apple: "#", audiomack: "#" } },
  ];

  const videos = [
    { title: "FEM (Official Video)", url: "https://www.youtube.com/embed/XXXXXXXX" },
    { title: "Jowo (Official Video)", url: "https://www.youtube.com/embed/XXXXXXXX" },
    { title: "So Crazy (ft. Lil Baby)", url: "https://www.youtube.com/embed/XXXXXXXX" },
    { title: "La La (ft. Ckay)", url: "https://www.youtube.com/embed/XXXXXXXX" },
  ];

  return (
    <section className="py-5 bg-dark text-light">
      <div className="container">
        {/* Header */}
        <div className="row align-items-center mb-5">
          <div className="col-md-5 text-center">
            <img src="/album7.jpeg" alt={`${albumTitle} cover`} className="img-fluid rounded shadow mb-3" style={{ maxHeight: "350px" }} />
          </div>
          <div className="col-md-7">
            <h2 className="text-warning fw-bold mb-3">{`${albumTitle} (${albumYear})`}</h2>
            <p className="text-light fs-6">
              <em>
                <strong>{albumTitle}</strong> was Davido’s highly anticipated third studio album, 
                released in 2020. It features global stars like <span className="text-warning">Nicki Minaj</span>, 
                <span className="text-warning"> Chris Brown</span>, <span className="text-warning"> Young Thug</span>, 
                <span className="text-warning"> Lil Baby</span>, <span className="text-warning"> Nas</span>, and 
                <span className="text-warning"> Tiwa Savage</span>, cementing Davido’s place as an international Afrobeats icon.
              </em>
            </p>
          </div>
        </div>

        {/* Tracklist */}
        <h4 className="text-warning">Tracklist</h4>
        <ul className="list-group mb-4">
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

        {/* Album Credits */}
        <h4 className="text-warning">Album Credits</h4>
        <p>
          <strong>Producers:</strong> Fresh VDM, Speroach Beatz, Napji, Kiddominant, Hit-Boy, others<br />
          <strong>Writers / Featured Artists:</strong> Davido, Nicki Minaj, Chris Brown, Young Thug, Lil Baby, Nas, Mayorkun, Tiwa Savage, Bella Shmurda, Sauti Sol, Sho Madjozi, Ckay<br />
          <strong>Label:</strong> DMW, RCA Records, Sony Music<br />
          <strong>Release Date:</strong> November 13, 2020
        </p>

        {/* Video Section */}
        <h4 className="text-warning mb-3">Album Videos</h4>
        <div className="row g-4 mb-5">
          {videos.map((v, i) => (
            <div key={i} className="col-md-6">
              <VideoCard url={v.url} caption={v.title} tourName={albumTitle} />
            </div>
          ))}
        </div>

        {/* Subscribe & Footer */}
        <Subscribe />
        <Footer />
      </div>
    </section>
  );
}

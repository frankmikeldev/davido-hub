"use client";
import Footer from "../../components/Footer";
import VideoCard from "../../components/VideoCard";
import Subscribe from "../../components/Subscribe";
;

export default function Timeless() {
  const albumTitle = "Timeless";
  const albumYear = 2023;

  const tracks = [
    { title: "OVER DEM", links: { spotify: "https://open.spotify.com/track/0LrtMv0fs0nwxPgsV1lqya", apple: "#", audiomack: "#" } },
    { title: "FEEL", links: { spotify: "https://open.spotify.com/track/0xgJW8a85QW7nYsmSBRL5i", apple: "#", audiomack: "#" } },
    { title: "IN THE GARDEN (ft. Morravey)", links: { spotify: "https://open.spotify.com/track/7a1cBYU9U43DrkK5tAiMFz", apple: "#", audiomack: "#" } },
    { title: "GODFATHER", links: { spotify: "https://open.spotify.com/track/1HeFPCdVt8IYQydKQGH3Pn", apple: "#", audiomack: "#" } },
    { title: "UNAVAILABLE (ft. Musa Keys)", links: { spotify: "https://open.spotify.com/track/3sjVQ9X8gPlu11Co7YhTxS", apple: "#", audiomack: "#" } },
    { title: "BOP (ft. Dexta Daps)", links: { spotify: "https://open.spotify.com/track/1A5B3xFrqFwjZfYVZCMNcx", apple: "#", audiomack: "#" } },
    { title: "E PAIN ME", links: { spotify: "https://open.spotify.com/track/6QfFOeFH2dnvhcZJqpMX9i", apple: "#", audiomack: "#" } },
    { title: "AWAY", links: { spotify: "https://open.spotify.com/track/0CFmS6r30YIOCwRvDDDeWG", apple: "#", audiomack: "#" } },
    { title: "PRECISION", links: { spotify: "https://open.spotify.com/track/4a2YAg7HgDLtBB4O5MfQJz", apple: "#", audiomack: "#" } },
    { title: "KANTE (ft. Fave)", links: { spotify: "https://open.spotify.com/track/1m9S1GZeHtxsnEDj4rGUN6", apple: "#", audiomack: "#" } },
    { title: "NA MONEY (ft. The Cavemen., Angélique Kidjo)", links: { spotify: "https://open.spotify.com/track/5h9Y8qJkXn6bG5rZQ6Q1up", apple: "#", audiomack: "#" } },
    { title: "U (JUJU) (ft. Skepta)", links: { spotify: "https://open.spotify.com/track/2eAwU3QYk5LAgqvW6E9+R2", apple: "#", audiomack: "#" } },
    { title: "NO COMPETITION (ft. Asake)", links: { spotify: "https://open.spotify.com/track/3cGqG4pMqWWsQATi8R8whV", apple: "#", audiomack: "#" } },
    { title: "PICASSO (ft. Logos Olori)", links: { spotify: "https://open.spotify.com/track/2OFeYGfRmuhhCg9Gg8hJYH", apple: "#", audiomack: "#" } },
    { title: "FOR THE ROAD", links: { spotify: "https://open.spotify.com/track/5A3L9DXjLPyA2kZZgwyUr0", apple: "#", audiomack: "#" } },
    { title: "LCND (Legends Can Never Die)", links: { spotify: "https://open.spotify.com/track/2I8hpWLKekJy5oQ1OtSWT8", apple: "#", audiomack: "#" } },
    { title: "CHAMPION SOUND (ft. Focalistic)", links: { spotify: "https://open.spotify.com/track/5uVVj3VPBzNw2K6JqqPiFQ", apple: "#", audiomack: "#" } },
  ];

  const videos = [
    { title: "UNAVAILABLE (ft. Musa Keys)", url: "https://www.youtube.com/embed/XXXXXXXX" },
    { title: "FEEL (Official Video)", url: "https://www.youtube.com/embed/XXXXXXXX" },
    { title: "NA MONEY (ft. The Cavemen., Angélique Kidjo)", url: "https://www.youtube.com/embed/XXXXXXXX" },
    { title: "NO COMPETITION (ft. Asake)", url: "https://www.youtube.com/embed/XXXXXXXX" },
  ];

  return (
    <section className="py-5 bg-dark text-light">
      <div className="container">
        {/* Header */}
        <div className="row align-items-center mb-5">
          <div className="col-md-5 text-center">
            <img src="/album8.jpeg" alt={`${albumTitle} cover`} className="img-fluid rounded shadow mb-3" style={{ maxHeight: "350px" }} />
          </div>
          <div className="col-md-7">
            <h2 className="text-warning fw-bold mb-3">{`${albumTitle} (${albumYear})`}</h2>
            <p className="text-light fs-6">
              <em>
                <strong>{albumTitle}</strong> is Davido’s fourth studio album, released in 2023. 
                Featuring collaborations with <span className="text-warning">Asake</span>, 
                <span className="text-warning"> Skepta</span>, <span className="text-warning"> The Cavemen.</span>, 
                <span className="text-warning"> Angélique Kidjo</span>, and many more, the project solidified 
                Davido’s legendary status with Afrobeats anthems like{" "}
                <span className="text-warning">UNAVAILABLE</span> and{" "}
                <span className="text-warning">FEEL</span>.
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
          <strong>Producers:</strong> Magicsticks, Blaisebeatz, Rore, Damie, others<br />
          <strong>Writers / Featured Artists:</strong> Davido, Asake, Skepta, Angélique Kidjo, Fave, The Cavemen., Logos Olori, Musa Keys, Dexta Daps, Focalistic, Morravey<br />
          <strong>Label:</strong> Davido Music Worldwide (DMW), Sony Music, Columbia Records<br />
          <strong>Release Date:</strong> March 31, 2023
        </p>

        {/* Videos */}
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

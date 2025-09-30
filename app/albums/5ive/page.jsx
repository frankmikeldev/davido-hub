"use client";
import Footer from "../../components/Footer";
import VideoCard from "../../components/VideoCard";
import Subscribe from "../../components/Subscribe";


export default function FiveAlbum() {
  const albumTitle = "5ive";
  const albumYear = 2025;

  const tracks = [
    { title: "Five – Alhanislam", links: {
        spotify: "https://open.spotify.com/track/5ive_alhanislam", // hypothetical
        apple: "https://music.apple.com/track/5ive_alhanislam",
        audiomack: "https://audiomack.com/track/5ive_alhanislam"
      }},
    { title: "Anything", links: {
        spotify: "https://open.spotify.com/track/anything",
        apple: "https://music.apple.com/track/anything",
        audiomack: "https://audiomack.com/track/anything"
      }},
    { title: "Be There Still", links: {
        spotify: "https://open.spotify.com/track/be_there_still",
        apple: "https://music.apple.com/track/be_there_still",
        audiomack: "https://audiomack.com/track/be_there_still"
      }},
    { title: "CFMF", links: {
        spotify: "https://open.spotify.com/track/cfmf",
        apple: "https://music.apple.com/track/cfmf",
        audiomack: "https://audiomack.com/track/cfmf"
      }},
    { title: "10 Kilo", links: {
        spotify: "https://open.spotify.com/track/10_kilo",
        apple: "https://music.apple.com/track/10_kilo",
        audiomack: "https://audiomack.com/track/10_kilo"
      }},
    { title: "Offa Me (ft. Victoria Monét)", links: {
        spotify: "https://open.spotify.com/track/offa_me",
        apple: "https://music.apple.com/track/offa_me",
        audiomack: "https://audiomack.com/track/offa_me"
      }},
    { title: "Don’t Know", links: {
        spotify: "https://open.spotify.com/track/dont_know",
        apple: "https://music.apple.com/track/dont_know",
        audiomack: "https://audiomack.com/track/dont_know"
      }},
    { title: "R&B (ft. Shenseea & 450)", links: {
        spotify: "https://open.spotify.com/track/rnb",
        apple: "https://music.apple.com/track/rnb",
        audiomack: "https://audiomack.com/track/rnb"
      }},
    { title: "Awuke (ft. YG Marley)", links: {
        spotify: "https://open.spotify.com/track/awuke",
        apple: "https://music.apple.com/track/awuke",
        audiomack: "https://audiomack.com/track/awuke"
      }},
    { title: "Holy Water (ft. Victony & Musa Keys)", links: {
        spotify: "https://open.spotify.com/track/holy_water",
        apple: "https://music.apple.com/track/holy_water",
        audiomack: "https://audiomack.com/track/holy_water"
      }},
    { title: "Nuttin Dey", links: {
        spotify: "https://open.spotify.com/track/nuttin_dey",
        apple: "https://music.apple.com/track/nuttin_dey",
        audiomack: "https://audiomack.com/track/nuttin_dey"
      }},
    { title: "Titanium (ft. Chris Brown)", links: {
        spotify: "https://open.spotify.com/track/titanium",
        apple: "https://music.apple.com/track/titanium",
        audiomack: "https://audiomack.com/track/titanium"
      }},
    { title: "Lately", links: {
        spotify: "https://open.spotify.com/track/lately",
        apple: "https://music.apple.com/track/lately",
        audiomack: "https://audiomack.com/track/lately"
      }},
    { title: "Tek (ft. Becky G)", links: {
        spotify: "https://open.spotify.com/track/tek",
        apple: "https://music.apple.com/track/tek",
        audiomack: "https://audiomack.com/track/tek"
      }},
    { title: "Funds (ft. ODUMODUBLVCK & Chike)", links: {
        spotify: "https://open.spotify.com/track/funds",
        apple: "https://music.apple.com/track/funds",
        audiomack: "https://audiomack.com/track/funds"
      }},
    { title: "Lover Boy (ft. Tayc & Dadju)", links: {
        spotify: "https://open.spotify.com/track/loverboy",
        apple: "https://music.apple.com/track/loverboy",
        audiomack: "https://audiomack.com/track/loverboy"
      }},
    { title: "With You (ft. Omah Lay)", links: {
        spotify: "https://open.spotify.com/track/with_you",
        apple: "https://music.apple.com/track/with_you",
        audiomack: "https://audiomack.com/track/with_you"
      }},
  ];

  const videos = [
    { title: "Awuke (ft. YG Marley)", url: "https://www.youtube.com/embed/XXXXXXXX" },
    { title: "Be There Still", url: "https://www.youtube.com/embed/XXXXXXXX" },
    { title: "Offa Me (ft. Victoria Monét)", url: "https://www.youtube.com/embed/XXXXXXXX" },
    { title: "With You (ft. Omah Lay)", url: "https://www.youtube.com/embed/XXXXXXXX" },
  ];

  return (
    <section className="py-5 bg-dark text-light">
      <div className="container">
        {/* Header */}
        <div className="row align-items-center mb-5">
          <div className="col-md-5 text-center">
            <img
              src="/album10.jpeg"
              alt={`${albumTitle} cover`}
              className="img-fluid rounded shadow mb-3"
              style={{ maxHeight: "350px" }}
            />
          </div>
          <div className="col-md-7">
            <h2 className="text-warning fw-bold mb-3">{`${albumTitle} (${albumYear})`}</h2>
           <p className="text-light fs-6">
  <em>
    Davido’s fifth studio album, <strong>5ive</strong>, was released on April 18, 2025. 
    It spans 17 tracks, featuring global and Nigerian artists like Victoria Monét, Chris Brown, Becky G, Omah Lay, and more.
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
<strong>Producers:</strong> Marvey Muzique, DJ Maphorisa, Tempoe, Blaisebeatz, Selebobo, Michaël Brun, and more.<br />
          <strong>Featured Artists / Writers:</strong> Victoria Monét, Chris Brown, Becky G, Omah Lay, Victony, Musa Keys, YG Marley, Shenseea & 450, Tayc & Dadju, etc.<br />
          <strong>Label:</strong> DMW, Columbia, Sony Music <br />
          <strong>Release Date:</strong> April 18, 2025 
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

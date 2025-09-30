import Footer from "../../components/Footer";
import Subscribe from "../../components/Subscribe";
import VideoCard from "../../components/VideoCard"; // ✅ Import VideoCard

export default function AGoodTimeTour() {
  const videos = [
    { url: "https://www.youtube.com/embed/4CnYjLrYA-U", caption: "Live in Lagos (Feb 2020)" },
    { url: "https://www.youtube.com/embed/skn04A26MWE", caption: "Lagos Performance (Mar 2020)" },
    { url: "https://www.youtube.com/embed/308kCpM", caption: "Behind the Scenes (Mar 2020)" },
    { url: "https://www.youtube.com/embed/Mlxd8Xvtd6s", caption: "US Leg (Apr 2020)" },
    { url: "https://www.youtube.com/embed/V_bz9upvUVI", caption: "Scotiabank Arena, Toronto (Apr 2020)" },
    { url: "https://www.youtube.com/embed/xyz216", caption: "Amway Center, Orlando (May 2020)" },
  ];

  return (
    <section className="py-5 bg-black text-light">
      <div className="container">
        <h1 className="text-warning fw-bold mb-4 text-center">A Good Time Tour</h1>

        {/* Intro Section */}
        <div className="row mb-5">
          <div className="col-md-6">
            <img src="/tour2.jpeg" alt="A Good Time Tour" className="img-fluid rounded shadow" />
          </div>
          <div className="col-md-6 d-flex flex-column justify-content-center">
            <h3 className="fw-bold">Year: <span className="text-warning">2020</span></h3>
            <p className="fs-5">
              Following the success of his album <b>A Good Time</b>, Davido performed across North America, bringing Afrobeats to sold-out venues.
            </p>
            <ul className="list-unstyled fs-5">
              <li>🌎 Locations: North America</li>
              <li>🎶 Major Hits: Risky, Blow My Mind</li>
              <li>🎤 Guest Artists: Chris Brown, Popcaan</li>
            </ul>
          </div>
        </div>

        {/* Videos */}
        <h2 className="text-center text-warning fw-bold mb-4">Tour Highlights</h2>
        <div className="row g-4">
          {videos.map((video, i) => (
            <div key={i} className="col-12 col-md-6">
              <VideoCard url={video.url} caption={video.caption} tourName="A Good Time Tour" />
            </div>
          ))}
        </div>
      </div>

      {/* Subscribe Section */}
      <Subscribe />

      {/* Footer */}
      <Footer />
    </section>
  );
}

import Footer from "../../components/Footer";
import Subscribe from "../../components/Subscribe";
import VideoCard from "../../components/VideoCard"; // ✅ Import

export default function ThirtyBillionTour() {
  const videos = [
    { url: "https://www.youtube.com/embed/DMtg13jibjo", caption: "Live in Lagos (July 2017)" },
    { url: "https://www.youtube.com/embed/Wzx8ug4JDHQ", caption: "O2 Academy, Brixton UK (Aug 2017)" },
    { url: "https://www.youtube.com/embed/MC03qvMRkgI", caption: "30 Billion Experience, London (Sept 2017)" },
    { url: "https://www.youtube.com/embed/-o6V0iTlT5k", caption: "Stockholm Center, Sweden (Oct 2017)" },
    { url: "https://www.youtube.com/embed/921Pp8znvCs", caption: "Europe Leg Mini Documentary (Nov 2017)" },
    { url: "https://www.youtube.com/embed/DIYMqEGlMdQ", caption: "NYC, USA (Dec 2017)" },
  ];

  return (
    <section className="py-5 bg-black text-light">
      <div className="container">
        <h1 className="text-warning fw-bold mb-4 text-center">30 Billion World Tour</h1>

        {/* Intro */}
        <div className="row mb-5">
          <div className="col-md-6">
            <img src="/tour1.jpeg" alt="30 Billion Tour" className="img-fluid rounded shadow" />
          </div>
          <div className="col-md-6 d-flex flex-column justify-content-center">
            <h3 className="fw-bold">Year: <span className="text-warning">2017</span></h3>
            <p className="fs-5">
              The <b>30 Billion World Tour</b> was one of Davido’s biggest tours, spanning Africa, Europe, and North America. With smash hits like <i>If</i> and <i>Fall</i>, Davido brought Afrobeats to the world.
            </p>
            <ul className="list-unstyled fs-5">
              <li>🌍 Locations: Worldwide</li>
              <li>🎶 Major Hits: If, Fall, FIA</li>
              <li>👥 Guest Appearances: Various top African artists</li>
            </ul>
          </div>
        </div>

        {/* Videos */}
        <h2 className="text-center text-warning fw-bold mb-4">Tour Highlights</h2>
        <div className="row g-4">
          {videos.map((video, i) => (
            <div key={i} className="col-12 col-md-6">
              <VideoCard url={video.url} caption={video.caption} tourName="30 Billion Tour" />
            </div>
          ))}
        </div>
      </div>

      <Subscribe />
      <Footer />
    </section>
  );
}

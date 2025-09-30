import Footer from "../../components/Footer";
import Subscribe from "../../components/Subscribe"; 
import VideoCard from "../../components/VideoCard"; // ✅ Import VideoCard

export default function FiveTour() {
  const videos = [
    { url: "https://www.youtube.com/embed/xyz411", caption: "Coca-Cola Arena, Dubai (Jan 2025)" },
    { url: "https://www.youtube.com/embed/xyz412", caption: "Accra Sports Stadium, Ghana (Feb 2025)" },
    { url: "https://www.youtube.com/embed/xyz413", caption: "FNB Stadium, Johannesburg (Mar 2025)" },
    { url: "https://www.youtube.com/embed/xyz414", caption: "O2 Arena, London (Apr 2025)" },
    { url: "https://www.youtube.com/embed/xyz415", caption: "Staples Center, Los Angeles (May 2025)" },
    { url: "https://www.youtube.com/embed/xyz416", caption: "National Stadium, Abuja (Jun 2025)" },
  ];

  return (
    <section className="py-5 bg-black text-light">
      <div className="container">
        {/* Page Title */}
        <h1 className="text-warning fw-bold mb-4 text-center">Five Tour</h1>

        {/* Intro Section */}
        <div className="row mb-5">
          <div className="col-md-6">
            <img src="/tour4.jpeg" alt="Five Tour" className="img-fluid rounded shadow" />
          </div>
          <div className="col-md-6 d-flex flex-column justify-content-center">
            <h3 className="fw-bold">
              Year: <span className="text-warning">2025</span>
            </h3>
            <p className="fs-5">
              The upcoming <b>Five Tour</b> is one of Davido’s most anticipated world tours, covering Africa, Europe, the Middle East, and North America.
            </p>
            <ul className="list-unstyled fs-5">
              <li>🌍 Locations: Worldwide</li>
              <li>🎶 Expected Hits: New tracks from <i>Five</i></li>
              <li>🔥 Highlight: O2 Arena & Staples Center</li>
            </ul>
          </div>
        </div>

        {/* Videos Section */}
        <h2 className="text-center text-warning fw-bold mb-4">Tour Highlights</h2>
        <div className="row g-4">
          {videos.map((video, i) => (
            <div key={i} className="col-12 col-md-6">
              <VideoCard url={video.url} caption={video.caption} tourName="Five Tour" />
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

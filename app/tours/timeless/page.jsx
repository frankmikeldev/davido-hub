import Footer from "../../components/Footer";
import Subscribe from "../../components/Subscribe";
import VideoCard from "../../components/VideoCard"; // ✅ Import VideoCard

export default function TimelessTour() {
  const videos = [
    { url: "https://www.youtube.com/embed/xyz311", caption: "Madison Square Garden, NYC (Apr 2023)" },
    { url: "https://www.youtube.com/embed/xyz312", caption: "TD Garden, Boston (May 2023)" },
    { url: "https://www.youtube.com/embed/xyz313", caption: "Capital One Arena, DC (May 2023)" },
    { url: "https://www.youtube.com/embed/xyz314", caption: "O2 Arena, London (Jun 2023)" },
    { url: "https://www.youtube.com/embed/xyz315", caption: "Mercedes-Benz Arena, Berlin (Jul 2023)" },
    { url: "https://www.youtube.com/embed/xyz316", caption: "Palais 12, Brussels (Aug 2023)" },
  ];

  return (
    <section className="py-5 bg-black text-light">
      <div className="container">
        {/* Page Title */}
        <h1 className="text-warning fw-bold mb-4 text-center">Timeless Tour</h1>

        {/* Intro Section */}
        <div className="row mb-5">
          <div className="col-md-6">
            <img src="/tour3.jpeg" alt="Timeless Tour" className="img-fluid rounded shadow" />
          </div>
          <div className="col-md-6 d-flex flex-column justify-content-center">
            <h3 className="fw-bold">
              Year: <span className="text-warning">2023</span>
            </h3>
            <p className="fs-5">
              The <b>Timeless Tour</b> followed the release of Davido’s <i>Timeless</i> album, headlined by a legendary performance at Madison Square Garden.
            </p>
            <ul className="list-unstyled fs-5">
              <li>🌎 Locations: North America & Europe</li>
              <li>🎶 Major Hits: Unavailable, Feel, Away</li>
              <li>🔥 Highlight: Madison Square Garden Debut</li>
            </ul>
          </div>
        </div>

        {/* Videos Section */}
        <h2 className="text-center text-warning fw-bold mb-4">Tour Highlights</h2>
        <div className="row g-4">
          {videos.map((video, i) => (
            <div key={i} className="col-12 col-md-6">
              <VideoCard url={video.url} caption={video.caption} tourName="Timeless Tour" />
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

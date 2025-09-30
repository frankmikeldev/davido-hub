"use client";

import Footer from "../components/Footer";
import Subscribe from "../components/Subscribe"; 
import VideoCard from "../components/VideoCard"; // ✅ Import VideoCard

export default function ShowsPage() {
  // 20 placeholder show images
  const showImages = Array.from({ length: 20 }, (_, i) => `/show${i + 1}.jpeg`);

  // 12 YouTube highlight videos with captions
  const videos = [
    { url: "https://www.youtube.com/embed/DMtg13jibjo", caption: "Davido Live Performance 1" },
    { url: "https://www.youtube.com/embed/Wzx8ug4JDHQ", caption: "Davido World Tour Highlight" },
    { url: "https://www.youtube.com/embed/-o6V0iTlT5k", caption: "Behind the Scenes" },
    { url: "https://www.youtube.com/embed/921Pp8znvCs", caption: "Unforgettable Show" },
    { url: "https://www.youtube.com/embed/3fumBcKC6RE", caption: "Concert Vibes" },
    { url: "https://www.youtube.com/embed/tgbNymZ7vqY", caption: "Special Guest Performance" },
    { url: "https://www.youtube.com/embed/MC03qvMRkgI", caption: "O2 Academy Performance" },
    { url: "https://www.youtube.com/embed/DIYMqEGlMdQ", caption: "NYC Concert Night" },
    { url: "https://www.youtube.com/embed/xyz311", caption: "Timeless Tour NYC" },
    { url: "https://www.youtube.com/embed/xyz312", caption: "Boston Timeless Show" },
    { url: "https://www.youtube.com/embed/xyz314", caption: "London O2 Arena Show" },
    { url: "https://www.youtube.com/embed/xyz316", caption: "Brussels Timeless Performance" },
  ];

  return (
    <section className="py-5 bg-dark text-light">
      <div className="container">
        {/* Header */}
        <h1 className="text-center text-warning fw-bold mb-3">
          Shows & Concerts
        </h1>
        <p className="text-center mb-5 fs-5 text-light">
          Davido has performed in iconic venues worldwide, thrilling fans across
          continents with unforgettable concerts and global tours.
        </p>

        {/* Auto-sliding Bootstrap Carousel */}
        <div
          id="showsCarousel"
          className="carousel slide carousel-fade mb-5"
          data-bs-ride="carousel"
          data-bs-interval="2500"
        >
          <div className="carousel-inner rounded shadow">
            {showImages.map((src, i) => (
              <div
                key={i}
                className={`carousel-item ${i === 0 ? "active" : ""}`}
              >
                <img
                  src={src}
                  alt={`Show ${i + 1}`}
                  className="d-block w-100"
                  style={{
                    height: "400px",
                    objectFit: "cover",
                  }}
                />
              </div>
            ))}
          </div>

          {/* Controls */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#showsCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#showsCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>

        {/* Highlights */}
        <h2 className="text-warning fw-bold mb-4 text-center">
          Show Highlights
        </h2>
        <div className="row g-4 mb-5">
          {videos.map((video, i) => (
            <div key={i} className="col-md-6">
              <VideoCard 
                url={video.url} 
                caption={video.caption} 
                tourName="Shows & Concerts" 
              />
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

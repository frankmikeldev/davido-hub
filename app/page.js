import About from "./components/About";
import Tours from "./components/Tours";
import Shows from "./components/shows"; // ✅ Import Shows
import AlbumsSection from "./components/AlbumsSection"; // ✅ Import Albums
import AwardsDeals from "./components/AwardsDeals";
import FanHub from "./components/fanhub";

export default function Home() {
  const slides = [
    "/hero1.jpeg",
    "/hero2.jpeg",
    "/hero3.jpeg",
    "/hero4.jpeg",
    "/hero5.jpeg",
  ];

  return (
    <div>
      {/* Hero Section */}
      <div
        id="heroCarousel"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
        data-bs-interval="6000"
      >
        <div className="carousel-inner">
          {slides.map((src, i) => (
            <div
              key={i}
              className={`carousel-item ${i === 0 ? "active" : ""}`}
              style={{
                backgroundImage: `url(${src})`,
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                height: "90vh",
                width: "100%",
              }}
            >
              <div
                style={{
                  backgroundColor: "rgba(0,0,0,0.5)",
                  height: "100%",
                  width: "100%",
                }}
                className="d-flex flex-column justify-content-center align-items-center"
              >
                <h1 className="text-warning fw-bold display-3 text-center">
                  Welcome to Davido Hub 🎶
                </h1>
                <p className="text-light fs-5 text-center">
                  All about Davido – lifestyle, tours, shows, and more.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gray divider section */}
      <div style={{ backgroundColor: "#2c2c2c", height: "40px" }}></div>

      {/* About Section */}
      <About />

      {/* Tours Section */}
      <Tours />

      {/* Shows Section */}
      <Shows />

      {/* Albums Section */}
      <AlbumsSection />

      {/*AwardsDeals section*/}
      <AwardsDeals/>
{/*Fabhub section*/}
   <FanHub/>
    </div>
  );
}

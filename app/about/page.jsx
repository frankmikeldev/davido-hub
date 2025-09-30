"use client";

import Footer from "../components/Footer";
import Subscribe from "../components/Subscribe";
import VideoCard from "../components/VideoCard"; // ✅ Import VideoCard

export default function AboutPage() {
  const family = [
    { name: "Adedeji Adeleke", relation: "Father", img: "/family1.png" },
    { name: "Veronica Adeleke", relation: "Mother", img: "/family2.jpeg" },
    { name: "Chioma Avril Rowland", relation: "Wife", img: "/family3.jpeg" },
    { name: "Adewale Adeleke", relation: "Brother", img: "/family4.jpeg" },
    { name: "Sharon Adeleke", relation: "Sister", img: "/family5.jpeg" },
    { name: "Ademola Adeleke", relation: "Fav uncle", img: "/family6.jpeg" },
    { name: "Hailey Veronica Adeleke", relation: "Daughter", img: "/family7.jpeg" },
    { name: "Imade Adeleke", relation: "Daughter", img: "/family8.jpeg" },
    { name: "Adebayo Adeleke B-Red", relation: "Cousin", img: "/family9.jpeg" },
    { name: "Adenike Adeleke Nikos", relation: "Cousin", img: "/family10.jpeg" },
    { name: "Folasade Adeleke", relation: "Cousin", img: "/family11.jpeg" },
    { name: "Shina Adeleke", relation: "Cousin", img: "/family12.jpeg" },
  ];

  const fans = [
    { name: "Veronica Adeleke", role: "RIP 🕊️", img: "/fan1.jpeg" },
    { name: "Ifeanyi Adeleke Jnr", role: "RIP 🕊️", img: "/fan2.jpeg" },
    { name: "Asiaka Adeleke", role: "RIP 🕊️", img: "/fan3.jpg" },
  ];

  const crew = [
    { name: "Mayorkun", role: "Artist", img: "/crew1.jpg" },
    { name: "Peruzzi", role: "Artist", img: "/crew2.jpg" },
    { name: "Dremo", role: "Artist", img: "/crew3.jpg" },
    { name: "B-Red", role: "Artist", img: "/crew4.jpg" },
    { name: "Shina Rambo", role: "Artist", img: "/crew5.jpg" },
    { name: "Ichaba", role: "Artist", img: "/crew6.jpg" },
    { name: "Crew Member 7", role: "DJ", img: "/crew7.jpg" },
    { name: "Crew Member 8", role: "Producer", img: "/crew8.jpg" },
    { name: "Crew Member 9", role: "Songwriter", img: "/crew9.jpg" },
    { name: "Crew Member 10", role: "Backup Vocalist", img: "/crew10.jpg" },
    { name: "Crew Member 11", role: "Promoter", img: "/crew11.jpg" },
    { name: "Crew Member 12", role: "Media Manager", img: "/crew12.jpg" },
  ];

  const promoters = [
    { name: "Cubana Chief Priest", role: "Promoter", img: "/promoter1.jpg" },
    { name: "Special Spesh", role: "Hype Man", img: "/promoter2.jpg" },
    { name: "Efe Ogbeni", role: "Manager", img: "/promoter3.jpg" },
  ];

  const videos = [
    { title: "Davido Speaks About His Journey", url: "https://www.youtube.com/embed/DMtg13jibjo" },
    { title: "Davido on Afrobeats Going Global", url: "https://www.youtube.com/embed/Wzx8ug4JDHQ" },
    { title: "Davido Talks About His Family", url: "https://www.youtube.com/embed/-o6V0iTlT5k" },
    { title: "Davido Exclusive Interview", url: "https://www.youtube.com/embed/921Pp8znvCs" },
  ];

  const davidoImages = [
    "/davido1.jpeg","/davido2.jpeg","/davido3.jpeg","/davido4.jpeg","/davido5.jpeg",
    "/davido6.jpeg","/davido7.jpeg","/davido8.jpeg","/davido9.jpeg","/davido10.jpeg",
  ];

  return (
    <section className="py-5 bg-dark text-light">
      <div className="container">
        {/* Page Title */}
        <h1 className="text-center text-warning fw-bold mb-5">About Davido</h1>

        {/* Biography + Images */}
        <div className="row align-items-center mb-5">
          <div className="col-md-6">
            <h2 className="text-warning fw-bold mb-3">Biography</h2>
            <p className="fs-5">
              David Adedeji Adeleke, popularly known as <strong>Davido</strong>, is a Nigerian-American
              singer, songwriter, and record producer. Born on November 21, 1992, in Atlanta, Georgia, USA,
              and raised in Lagos, Nigeria, Davido has become one of the most influential Afrobeats artists
              worldwide. With numerous awards, hit singles, and international collaborations, Davido
              continues to push Afrobeats to global recognition.
            </p>
          </div>
          <div className="col-md-6">
            <div
              id="aboutCarousel"
              className="carousel slide carousel-fade"
              data-bs-ride="carousel"
              data-bs-interval="4000"
            >
              <div className="carousel-inner rounded shadow text-center">
                {davidoImages.map((src, i) => (
                  <div key={i} className={`carousel-item ${i === 0 ? "active" : ""}`}>
                    <img
                      src={src}
                      className="d-block mx-auto"
                      alt={`Davido ${i + 1}`}
                      style={{ maxHeight: "200px", width: "auto", objectFit: "contain" }}
                    />
                  </div>
                ))}
              </div>

              {/* Carousel Controls */}
              <button className="carousel-control-prev" type="button" data-bs-target="#aboutCarousel" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button className="carousel-control-next" type="button" data-bs-target="#aboutCarousel" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>
          </div>
        </div>

        {/* Family Section */}
        <h2 className="text-warning fw-bold mb-4">Family</h2>
        <div className="row g-4 mb-5">
          {family.map((f, i) => (
            <div key={i} className="col-md-3 col-sm-6">
              <div className="bg-black p-3 rounded shadow text-center">
                <img src={f.img} alt={f.name} className="img-fluid rounded mb-2" style={{ maxHeight: "160px", objectFit: "cover" }} />
                <h5 className="text-warning">{f.name}</h5>
                <p className="mb-0">{f.relation}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Forever in Our Hearts Section */}
        <h2 className="text-warning fw-bold mb-4">Forever in Our Hearts 🕊️</h2>
        <div className="row g-4 mb-5">
          {fans.map((f, i) => (
            <div key={i} className="col-md-3 col-sm-6">
              <div className="bg-black p-3 rounded shadow text-center">
                <img src={f.img} alt={f.name} className="img-fluid rounded mb-2" style={{ maxHeight: "160px", objectFit: "cover" }} />
                <h5 className="text-warning">{f.name}</h5>
                <p className="mb-0">{f.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Crew Section */}
        <h2 className="text-warning fw-bold mb-4">Crew Members</h2>
        <div className="row g-4 mb-5">
          {crew.map((c, i) => (
            <div key={i} className="col-md-3 col-sm-6">
              <div className="bg-black p-3 rounded shadow text-center">
                <img src={c.img} alt={c.name} className="img-fluid rounded mb-2" style={{ maxHeight: "160px", objectFit: "cover" }} />
                <h5 className="text-warning">{c.name}</h5>
                <p className="mb-0">{c.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Promoters Section */}
        <h2 className="text-warning fw-bold mb-4">Promoters</h2>
        <div className="row g-4 mb-5">
          {promoters.map((p, i) => (
            <div key={i} className="col-md-3 col-sm-6">
              <div className="bg-black p-3 rounded shadow text-center">
                <img src={p.img} alt={p.name} className="img-fluid rounded mb-2" style={{ maxHeight: "160px", objectFit: "cover" }} />
                <h5 className="text-warning">{p.name}</h5>
                <p className="mb-0">{p.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Videos Section */}
        <h2 className="text-warning fw-bold mb-4">More Highlights</h2>
        <div className="row g-4 mb-5">
          {videos.map((v, i) => (
            <div key={i} className="col-md-6">
              <VideoCard url={v.url} title={v.title} />
            </div>
          ))}
        </div>

        {/* Subscribe Section */}
        <Subscribe />

        {/* Footer */}
        <Footer />
      </div>
    </section>
  );
}

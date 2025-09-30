"use client";
import { useEffect, useRef } from "react";

export default function AlbumsSection() {
  const albums = [
    { title: "Omo Baba Olowo", year: 2012, cover: "/album3.jpeg", link: "/albums/omo-baba-olowo" },
    { title: "Son of Mercy", year: 2016, cover: "/album5.jpg", link: "/albums/son-of-mercy" },
    { title: "A Good Time", year: 2019, cover: "/album2.jpeg", link: "/albums/a-good-time" },
    { title: "A Better Time", year: 2020, cover: "/album7.jpeg", link: "/albums/a-better-time" },
    { title: "Timeless", year: 2023, cover: "/album1.jpeg", link: "/albums/timeless" },
    { title: "5ive", year: 2025, cover: "/album8.jpeg", link: "/albums/5ive" },
  ];

  const scrollRef = useRef(null);

  useEffect(() => {
    const container = scrollRef.current;
    let scrollAmount = 0;

    const interval = setInterval(() => {
      if (!container) return;
      container.scrollBy({ left: 220, behavior: "smooth" });
      scrollAmount += 220;

      if (scrollAmount >= container.scrollWidth - container.clientWidth) {
        scrollAmount = 0;
        container.scrollTo({ left: 0, behavior: "smooth" });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-5 bg-black text-light">
      <div className="container">
        {/* Section Heading */}
        <h2 className="text-warning fw-bold mb-4 text-center">Albums</h2>

        {/* Netflix-style Auto-Sliding Carousel */}
        <div
          ref={scrollRef}
          className="d-flex overflow-auto pb-3"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {albums.map((album, i) => (
            <div
              key={i}
              className="me-3 text-center"
              style={{ flex: "0 0 auto", scrollSnapAlign: "start" }}
            >
              <div className="card bg-dark text-light border-0 shadow-lg">
                <img
                  src={album.cover}
                  alt={album.title}
                  className="card-img-top"
                  style={{
                    width: "200px",
                    height: "280px",
                    objectFit: "cover",
                  }}
                />
                <div className="card-body p-2">
                  <h6 className="text-warning fw-bold mb-1">{album.title}</h6>
                  <small className="text-light d-block mb-2">{album.year}</small>
                <a href="/albums" className="btn btn-global">
  See More →
</a>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

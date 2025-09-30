"use client";
import { useState } from "react";

export default function Shows() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [touchedIndex, setTouchedIndex] = useState(null);

  const shows = [
    {
      id: 1,
      image: "/show1.jpg",
      title: "O2 Arena London",
      date: "March 2023",
      location: "London, UK",
      description: "Sold out performance at the iconic O2 Arena"
    },
    {
      id: 2,
      image: "/show2.jpg",
      title: "Madison Square Garden",
      date: "June 2022",
      location: "New York, USA",
      description: "Historic performance at MSG"
    },
    {
      id: 3,
      image: "/show3.jpg",
      title: "Afronation Festival",
      date: "August 2023",
      location: "Ghana",
      description: "Headlining Africa's biggest festival"
    }
  ];

  const handleMouseEnter = (index) => {
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  const handleTouchStart = (index) => {
    setTouchedIndex(index);
  };

  const handleTouchEnd = () => {
    setTimeout(() => setTouchedIndex(null), 150);
  };

  return (
    <section id="shows" className="py-5 bg-dark text-light">
      <div className="container text-center">
        {/* Header */}
        <h2 className="text-warning fw-bold mb-3">Shows & Concerts</h2>
        <p className="text-light mb-5">
          Davido has headlined countless shows and concerts, both locally and globally,
          thrilling millions of fans with unforgettable performances.
        </p>

        {/* Shows Grid */}
        <div className="row g-4">
          {shows.map((show, index) => (
            <div key={show.id} className="col-md-4">
              <div
                className={`show-card rounded shadow position-relative overflow-hidden ${
                  hoveredIndex === index || touchedIndex === index ? 'hovered' : ''
                }`}
                style={{
                  backgroundImage: `url('${show.image}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  height: "120px",
                  cursor: "pointer",
                  transition: "all 0.3s ease"
                }}
                onMouseEnter={() => handleMouseEnter(index)}
                onMouseLeave={handleMouseLeave}
                onTouchStart={() => handleTouchStart(index)}
                onTouchEnd={handleTouchEnd}
              >
                {/* Overlay */}
                <div className="overlay position-absolute w-100 h-100 d-flex align-items-center justify-content-center">
                  <div className="overlay-content text-center p-3">
                    <h6 className="text-warning fw-bold mb-1">{show.title}</h6>
                    <small className="text-light d-block mb-1">{show.date}</small>
                    <small className="text-light opacity-75">{show.location}</small>
                    <p className="description text-light small mb-0 mt-2">{show.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* See More Button */}
        <div className="mt-4">
                <a href="/shows" className="btn btn-global">
  Explore Shows →
</a>
        </div>
      </div>

      <style jsx>{`
        .show-card {
          transform: scale(1);
          filter: brightness(0.8);
        }
        
        .show-card:hover,
        .show-card.hovered {
          transform: scale(1.05) translateY(-5px);
          filter: brightness(1.1);
          box-shadow: 0 10px 25px rgba(255, 193, 7, 0.3) !important;
        }

        .overlay {
          background: rgba(0, 0, 0, 0.3);
          opacity: 0;
          transition: all 0.3s ease;
        }

        .show-card:hover .overlay,
        .show-card.hovered .overlay {
          opacity: 1;
          background: rgba(0, 0, 0, 0.8);
        }

        .overlay-content {
          transform: translateY(20px);
          transition: all 0.3s ease;
        }

        .show-card:hover .overlay-content,
        .show-card.hovered .overlay-content {
          transform: translateY(0);
        }

        .description {
          opacity: 0;
          transition: all 0.3s ease 0.1s;
        }

        .show-card:hover .description,
        .show-card.hovered .description {
          opacity: 1;
        }

        /* Mobile touch improvements */
        @media (max-width: 768px) {
          .show-card {
            height: 140px;
          }
          
          .show-card:active {
            transform: scale(1.02) translateY(-2px);
          }
        }

        /* Accessibility improvements */
        .show-card:focus {
          outline: 2px solid #ffc107;
          outline-offset: 2px;
        }

        /* Smooth transitions for all states */
        * {
          -webkit-tap-highlight-color: transparent;
        }
      `}</style>
    </section>
  );
}
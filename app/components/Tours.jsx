"use client";

import Link from "next/link";
import { useState } from "react";

export default function Tours() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [touchedIndex, setTouchedIndex] = useState(null);

  const tours = [
    {
      href: "/tours/30billion",
      title: "30 Billion Tour",
      location: "World, Tour",
      date: "2017",
      image: "/tour1.jpeg",
      description: "Global tour reaching over 50 cities worldwide"
    },
    {
      href: "/tours/agoodtime",
      title: "A Good Time Tour",
      location: "North, America",
      date: "2020",
      image: "/tour2.jpeg",
      description: "Bringing Afrobeats to North American audiences"
    },
    {
      href: "/tours/timeless",
      title: "Timeless Tour",
      location: "New York, USA",
      date: "2023",
      image: "/tour3.jpeg",
      description: "Celebrating the Timeless album release"
    },
    {
      href: "/tours/five",
      title: "Five Tour",
      location: "USA",
      date: "2025",
      image: "/tour4.jpeg",
      description: "Upcoming tour celebrating 5th studio album"
    },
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
    <section id="tours" className="py-5 bg-black text-light">
      <div className="container text-center">
        {/* Header */}
        <h2 className="text-warning fw-bold mb-3">Tours</h2>
        <p className="text-light mb-5">
          Davido has taken Afrobeats to the world with unforgettable tours, 
          thrilling fans across Africa, Europe, America, and beyond.
        </p>

        {/* Tours Grid */}
        <div className="row g-2">
          {tours.map((tour, i) => (
            <div key={i} className="col-12 col-sm-6 col-md-3">
              <div 
                className={`tour-card card bg-dark text-white shadow-sm h-100 position-relative overflow-hidden ${
                  hoveredIndex === i || touchedIndex === i ? 'hovered' : ''
                }`}
                style={{ 
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease"
                }}
                onMouseEnter={() => handleMouseEnter(i)}
                onMouseLeave={handleMouseLeave}
                onTouchStart={() => handleTouchStart(i)}
                onTouchEnd={handleTouchEnd}
              >
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="card-img tour-image"
                  style={{ 
                    height: "200px", 
                    objectFit: "cover",
                    transition: "all 0.3s ease"
                  }}
                />
                
                {/* Main Overlay */}
                <div className="main-overlay card-img-overlay d-flex flex-column justify-content-end p-3">
                  <h6 className="card-title text-warning fw-bold mb-1">
                    {tour.title}
                  </h6>
                  <p className="card-text mb-1 fw-semibold small text-light">
                    {tour.location}
                  </p>
                  <small className="fw-bold text-light">{tour.date}</small>
                </div>

                {/* Hover Overlay */}
                <div className="hover-overlay position-absolute w-100 h-100 d-flex align-items-center justify-content-center">
                  <div className="hover-content text-center p-3">
                    <h6 className="text-warning fw-bold mb-2">{tour.title}</h6>
                    <p className="text-light small mb-2">{tour.description}</p>
                    <div className="mb-2">
                      <small className="text-light opacity-75">{tour.location} • {tour.date}</small>
                    </div>
                    <Link
                      href={tour.href}
                      className="btn btn-global"
                      style={{
                        textDecoration: "none"
                      }}
                    >
                      Explore Tour →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .tour-card {
          transform: scale(1);
          filter: brightness(0.9);
        }
        
        .tour-card:hover,
        .tour-card.hovered {
          transform: scale(1.05) translateY(-8px);
          filter: brightness(1);
          box-shadow: 0 15px 30px rgba(255, 193, 7, 0.4) !important;
        }

        .tour-image {
          transition: all 0.4s ease;
        }

        .tour-card:hover .tour-image,
        .tour-card.hovered .tour-image {
          transform: scale(1.1);
          filter: brightness(1.2);
        }

        /* Main overlay - always visible */
        .main-overlay {
          background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 50%, transparent 100%);
          opacity: 1;
          transition: all 0.3s ease;
        }

        /* Hide main overlay on hover */
        .tour-card:hover .main-overlay,
        .tour-card.hovered .main-overlay {
          opacity: 0;
        }

        /* Hover overlay - hidden by default */
        .hover-overlay {
          background: rgba(0, 0, 0, 0.9);
          opacity: 0;
          transition: all 0.3s ease;
          top: 0;
          left: 0;
        }

        /* Show hover overlay on hover */
        .tour-card:hover .hover-overlay,
        .tour-card.hovered .hover-overlay {
          opacity: 1;
        }

        .hover-content {
          transform: translateY(20px);
          transition: all 0.3s ease 0.1s;
        }

        .tour-card:hover .hover-content,
        .tour-card.hovered .hover-content {
          transform: translateY(0);
        }

        /* Button styles - keep original size, only add gentle hover effect */
        .btn-global:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        }

        /* Mobile optimizations */
        @media (max-width: 768px) {
          .tour-card {
            margin-bottom: 1rem;
          }
          
          .tour-card:active {
            transform: scale(1.02) translateY(-3px);
          }

          .hover-overlay {
            background: rgba(0, 0, 0, 0.85);
          }
        }

        /* Accessibility */
        .tour-card:focus {
          outline: 2px solid #ffc107;
          outline-offset: 2px;
        }

        /* Smooth touch interactions */
        * {
          -webkit-tap-highlight-color: transparent;
        }

        /* Additional animations */
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(255, 193, 7, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(255, 193, 7, 0); }
          100% { box-shadow: 0 0 0 0 rgba(255, 193, 7, 0); }
        }

        .tour-card:hover,
        .tour-card.hovered {
          animation: pulse 2s infinite;
        }
      `}</style>
    </section>
  );
}
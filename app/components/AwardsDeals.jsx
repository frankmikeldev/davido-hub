"use client";
import { useState, useEffect } from "react";

export default function AwardsDeals() {
  const awards = [
    {
      image: "/awards/grammy.png",
      title: "Grammy Nominee – Best Global Album",
      year: 2023,
      description:
        "Davido's album *Timeless* received a Grammy nomination for Best Global Album, marking a milestone in Afrobeats history.",
    },
    {
      image: "/awards/bet.png",
      title: "BET Best International Act",
      year: 2018,
      description:
        "Honored with the prestigious BET Award for Best International Act, showcasing Davido's global reach.",
    },
    {
      image: "/awards/soundcity.png",
      title: "Soundcity MVP – Artist of the Year",
      year: 2020,
      description:
        "Recognized as Artist of the Year by Soundcity MVP Awards for exceptional artistry and performance.",
    },
    {
      image: "/awards/davido7.jpeg",
      title: "AFRIMMA Best Male West Africa",
      year: 2021,
      description:
        "Awarded Best Male West Africa at AFRIMMA, solidifying Davido's influence across the continent.",
    },
  ];

  const deals = [
    { logo: "/deals/pepsi.png", brand: "Pepsi", caption: "Global Ambassador since 2016" },
    { logo: "/deals/infinix.png", brand: "Infinix", caption: "Brand Ambassador from 2018" },
    { logo: "/deals/puma.png", brand: "Puma", caption: "Led a global campaign in 2021" },
    { logo: "/deals/Martell-Cognac.avif", brand: "Martell", caption: "Ambassador partnership in 2021" },
    { logo: "/deals/nike.png", brand: "Nike", caption: "Special collaboration in 2022" },
    { logo: "/deals/spotify.png", brand: "Spotify", caption: "Streaming deal in 2023" },
    { logo: "/deals/uba.png", brand: "UBA", caption: "Bank partnership in 2020" },
    { logo: "/deals/apple.png", brand: "Apple Music", caption: "Global spotlight deal" },
  ];

  const [flippedIndex, setFlippedIndex] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleFlip = (i) => {
    setFlippedIndex(flippedIndex === i ? null : i);
  };

  // Auto-flip functionality for awards
  useEffect(() => {
    const flipInterval = setInterval(() => {
      setFlippedIndex(prev => {
        if (prev === null) {
          return 0; // Start with first card
        } else if (prev === awards.length - 1) {
          return null; // Reset to show all fronts
        } else {
          return prev + 1; // Move to next card
        }
      });
    }, 2500); // Flip every 2.5 seconds

    return () => clearInterval(flipInterval);
  }, [awards.length]);

  // Auto-scroll functionality for deals
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % deals.length);
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [deals.length]);

  return (
    <section className="py-5 bg-dark text-light">
      <div className="container">
        {/* Awards Section */}
        <div className="text-center mb-5">
          <h2 className="fw-bold text-warning">🏆 The Trophy Room</h2>
          <p className="text-light">
            A showcase of Davido's iconic awards and milestones
          </p>
        </div>

        <div className="row g-4 mb-4">
          {awards.map((award, i) => (
            <div key={i} className="col-md-3 col-sm-6">
              <div
                className={`card flip-card shadow-lg ${
                  flippedIndex === i ? "flipped" : ""
                }`}
                style={{
                  cursor: "pointer",
                  perspective: "1000px",
                  height: "280px",
                  border: "none",
                  backgroundColor: "transparent",
                }}
                onClick={() => handleFlip(i)}
              >
                <div className="flip-card-inner h-100">
                  {/* Front - Now shows text/caption */}
                  <div className="flip-card-front h-100 d-flex flex-column justify-content-center align-items-center p-3 bg-dark">
                    <h6 className="fw-bold text-warning text-center">{award.title}</h6>
                    <small className="text-light mb-2">{award.year}</small>
                    <p className="text-light small text-center">{award.description}</p>
                  </div>
                  {/* Back - Now shows image */}
                  <div
                    className="flip-card-back h-100 d-flex justify-content-center align-items-center"
                    style={{
                      backgroundImage: `url(${award.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      borderRadius: "10px",
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* See More Awards Button */}
        <div className="text-center mb-5">
                <a href="/awards" className="btn btn-global">
  Explore Awards →
</a>
        </div>

        {/* Deals Section */}
        <div className="text-center mb-5">
          <h2 className="fw-bold text-warning">🤝 Brand Deals</h2>
          <p className="text-light">
            Highlighting Davido's collaborations with top global brands
          </p>
        </div>

        {/* Auto-scrolling deals */}
        <div className="deals-container mb-4">
          <div 
            className="deals-slider"
            style={{
              transform: `translateX(-${currentSlide * (220 + 16)}px)`, // 220px card width + 16px gap
              transition: 'transform 0.5s ease-in-out'
            }}
          >
            {[...deals, ...deals].map((deal, i) => ( // Duplicate for seamless loop
              <div
                key={i}
                className="deal-card text-light shadow-lg text-center d-flex flex-column justify-content-center"
                style={{
                  backgroundImage: `url(${deal.logo})`,
                }}
              >
                <div className="overlay"></div>
                <div className="content">
                  <h6 className="fw-bold text-warning">{deal.brand}</h6>
                  <small className="text-light">{deal.caption}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* See More Deals Button */}
        <div className="text-center">
                 <a href="/deals" className="btn btn-global">
  Explore Deals →
</a>
        </div>
      </div>

      {/* CSS */}
      <style jsx>{`
        /* Flip cards */
        .flip-card {
          perspective: 1000px;
        }
        .flip-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.6s;
        }
        .flip-card.flipped .flip-card-inner {
          transform: rotateY(180deg);
        }
        .flip-card-front,
        .flip-card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          border-radius: 10px;
          border: none;
          outline: none;
        }
        .flip-card-back {
          transform: rotateY(180deg);
        }

        /* Auto-scrolling deals */
        .deals-container {
          overflow: hidden;
          width: 100%;
        }
        .deals-slider {
          display: flex;
          gap: 1rem;
          width: fit-content;
        }
        .deal-card {
          flex: 0 0 220px;
          height: 220px;
          border-radius: 12px;
          background-size: cover;
          background-position: center;
          position: relative;
        }
        .deal-card .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          border-radius: 12px;
        }
        .deal-card .content {
          position: relative;
          z-index: 2;
          padding: 1rem;
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
          .deals-slider {
            transform: translateX(-${currentSlide * (180 + 16)}px) !important;
          }
          .deal-card {
            flex: 0 0 180px;
            height: 180px;
          }
        }
      `}</style>
    </section>
  );
}
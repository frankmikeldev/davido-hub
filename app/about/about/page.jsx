"use client";

import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <section className="py-5 bg-dark text-light">
      <div className="container">
        {/* Page Title */}
        <h1 className="text-center text-warning fw-bold mb-5">
          About Davido
        </h1>

        {/* Biography */}
        <div className="mb-5">
          <h2 className="text-warning fw-bold mb-3">Biography</h2>
          <p className="fs-5">
            David Adedeji Adeleke, popularly known as <strong>Davido</strong>, is
            a Nigerian-American singer, songwriter, and record producer. Born on
            November 21, 1992, in Atlanta, Georgia, USA, and raised in Lagos,
            Nigeria, Davido has become one of the most influential Afrobeats
            artists worldwide. With numerous awards, hit singles, and
            international collaborations, Davido continues to push Afrobeats to
            global recognition.
          </p>
        </div>

        {/* Profile Box */}
        <div className="bg-black p-4 rounded shadow mb-5">
          <h2 className="text-warning fw-bold mb-3">Profile</h2>
          <ul className="list-unstyled fs-5">
            <li><strong>Name:</strong> David Adedeji Adeleke</li>
            <li><strong>Age:</strong> 32 (as of 2024)</li>
            <li><strong>Date of Birth:</strong> November 21, 1992</li>
            <li><strong>Nationality:</strong> Nigerian-American</li>
            <li><strong>Parents:</strong> Adedeji Adeleke & Veronica Adeleke</li>
            <li><strong>Wife:</strong> Chioma Avril Rowland</li>
            <li><strong>Children:</strong> 3</li>
            <li><strong>Brothers:</strong> Adewale Adeleke</li>
            <li><strong>Sisters:</strong> Sharon Adeleke</li>
          </ul>
        </div>

        {/* Crew Members */}
        <div className="bg-black p-4 rounded shadow mb-5">
          <h2 className="text-warning fw-bold mb-3">Crew Members</h2>
          <ul className="list-unstyled fs-5">
            <li>Mayorkun</li>
            <li>Peruzzi</li>
            <li>Dremo</li>
            <li>B-Red</li>
            <li>Shina Rambo</li>
            <li>Ichaba</li>
            <li>Yonda</li>
            <li>Danagog</li>
          </ul>
        </div>

        {/* Videos Section */}
        <div className="mb-5">
          <h2 className="text-warning fw-bold mb-3">Videos</h2>
          <div className="row g-4">
            {[
              "https://www.youtube.com/embed/DMtg13jibjo",
              "https://www.youtube.com/embed/Wzx8ug4JDHQ",
              "https://www.youtube.com/embed/-o6V0iTlT5k",
              "https://www.youtube.com/embed/921Pp8znvCs",
            ].map((url, i) => (
              <div key={i} className="col-md-6">
                <div className="ratio ratio-16x9 shadow rounded">
                  <iframe
                    src={url}
                    title={`about-video-${i}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </section>
  );
}

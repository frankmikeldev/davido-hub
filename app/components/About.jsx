"use client";

export default function About() {
  return (
    <section id="about" className="py-3 bg-dark text-light">
      <div className="container">
        <div className="row align-items-center">
          {/* Image column */}
          <div className="col-md-5 mb-3 mb-md-0">
            <img
              src="/about-davido.jpeg"
              alt="Davido"
              className="img-fluid rounded shadow"
            />
          </div>

          {/* Text column */}
          <div className="col-md-7 text-start">
            <h2 className="text-warning fw-bold mb-2">About Davido</h2>
            <p className="fs-6">
              David Adedeji Adeleke, popularly known as <strong>Davido</strong>,
              is a Nigerian-American singer and songwriter, recognized as one
              of the biggest stars in Afrobeats today.
            </p>
          <a href="/about" className="btn btn-global">
  Read More →
</a>

          </div>
        </div>
      </div>
    </section>
  );
}

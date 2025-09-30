"use client";

export default function Footer() {
  return (
    <footer className="bg-black text-warning py-4 mt-5">
      <div className="container text-center">
        <p className="mb-2">
          © {new Date().getFullYear()} Davido Hub. All Rights Reserved.
        </p>

        <div className="d-flex justify-content-center gap-3">
          <a href="/about" className="text-warning text-decoration-none">
            About
          </a>
          <a href="/tours" className="text-warning text-decoration-none">
            Tours
          </a>
          <a href="/shows" className="text-warning text-decoration-none">
            Shows
          </a>
          <a href="/media" className="text-warning text-decoration-none">
            Media
          </a>
          <a href="/albums" className="text-warning text-decoration-none">
            Albums
          </a>
          <a href="/awards" className="text-warning text-decoration-none">
            Awards
          </a>
          <a href="/contact" className="text-warning text-decoration-none">
            Contact
          </a>
        </div>

        {/* Social icons */}
        <div className="mt-3 d-flex justify-content-center gap-4">
          <a href="https://instagram.com/davido" target="_blank">
            <i className="bi bi-instagram fs-4"></i>
          </a>
          <a href="https://x.com/davido" target="_blank">
            <i className="bi bi-twitter-x fs-4"></i>
          </a>
          <a href="https://youtube.com/davido" target="_blank">
            <i className="bi bi-youtube fs-4"></i>
          </a>
          <a href="https://tiktok.com/@davido" target="_blank">
            <i className="bi bi-tiktok fs-4"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}

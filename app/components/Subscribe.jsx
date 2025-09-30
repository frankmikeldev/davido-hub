"use client";

export default function Subscribe() {
  return (
    <section className="py-5 bg-black text-light text-center">
      <div className="container">
        <h2 className="text-warning fw-bold mb-3">Stay Updated</h2>
        <p className="mb-4">
          Subscribe to get the latest news, updates, and exclusive content.
        </p>
        <form className="d-flex justify-content-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="form-control w-50 me-2"
          />
          <button
            type="submit"
            className="btn btn-sm fw-bold"
            style={{ backgroundColor: "#b8860b", color: "black", border: "none" }}
          >
            Subscribe →
          </button>
        </form>
      </div>
    </section>
  );
}

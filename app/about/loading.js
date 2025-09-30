export default function Loading() {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark text-warning">
      <div className="text-center">
        {/* Bootstrap spinner */}
        <div className="spinner-border text-warning" role="status" style={{ width: "3rem", height: "3rem" }}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 fw-bold">Loading Davido’s World...</p>
      </div>
    </div>
  );
}

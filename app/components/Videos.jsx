"use client";

export default function Videos() {
  const videos = [
    "https://www.youtube.com/embed/nkJhS3AZDO4",
    "https://www.youtube.com/embed/ScNNfyq3d_w",
    "https://www.youtube.com/embed/US5nbWDRTw8",
    "https://www.youtube.com/embed/qF9NWJkK9a8",
  ];

  return (
    <section id="videos" className="py-5 bg-black text-light">
      <div className="container text-center">
        <h2 className="text-warning fw-bold mb-4">Watch Davido</h2>
        <div className="row g-4">
          {videos.map((url, i) => (
            <div key={i} className="col-md-6">
              <div className="ratio ratio-16x9 rounded shadow">
                <iframe
                  src={url}
                  title={`Davido video ${i + 1}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

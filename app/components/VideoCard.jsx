"use client";
import { useState } from "react";

export default function VideoCard({ url, caption, tourName }) {
  const [likes, setLikes] = useState(0);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  const handleLike = () => setLikes(likes + 1);

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (newComment.trim() !== "") {
      setComments([...comments, newComment]);
      setNewComment("");
    }
  };

  return (
    <div className="card bg-dark text-white border-0 shadow h-100">
      {/* Caption */}
      <div className="card-header bg-transparent border-0 text-warning fw-bold fs-5">
        {caption}
      </div>

      {/* Video */}
      <div className="ratio ratio-16x9">
        <iframe
          src={url}
          title={caption}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      {/* Like & Comment */}
      <div className="card-body">
        {/* Like button dark yellow */}
        <button
          onClick={handleLike}
          className="btn btn-sm fw-bold mb-2"
          style={{ backgroundColor: "#b8860b", color: "black", border: "none" }}
        >
          👍 Like ({likes})
        </button>

        {/* Comment input styled like Subscribe.jsx */}
        <form onSubmit={handleCommentSubmit} className="mb-2 d-flex">
          <input
            type="text"
            className="form-control form-control-sm rounded-start"
            style={{ backgroundColor: "white", color: "black", border: "1px solid #ccc" }}
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <button
            type="submit"
            className="btn btn-sm fw-bold rounded-end"
            style={{ backgroundColor: "#b8860b", color: "black", border: "none" }}
          >
            Post
          </button>
        </form>

        {/* Comments list with white background */}
        {comments.length > 0 && (
          <div className="mt-2 p-2 rounded" style={{ backgroundColor: "white", color: "black" }}>
            {comments.map((c, i) => (
              <p key={i} className="small mb-1">💬 {c}</p>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="card-footer bg-transparent border-0 text-end">
        <small className="text-light">🎬 {tourName}</small>
      </div>
    </div>
  );
}

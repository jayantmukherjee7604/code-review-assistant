import React from "react";

export default function ReviewView({ review }) {
  return (
    <div style={{ marginTop: 20, padding: 20, border: "1px solid #ccc" }}>
      <h2>Review Output</h2>

      <pre style={{ whiteSpace: "pre-wrap", fontSize: 14 }}>
        {review}
      </pre>
    </div>
  );
}

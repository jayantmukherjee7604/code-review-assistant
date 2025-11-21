import React, { useState } from "react";
import FileUpload from "./components/FileUpload";
import ReviewView from "./components/ReviewView";

export default function App() {
  const [review, setReview] = useState("");

  return (
    <div style={{ padding: 20 }}>
      <h1>Code Review Assistant</h1>

      <FileUpload setReview={setReview} />

      <ReviewView review={review} />
    </div>
  );
}

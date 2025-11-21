import React, { useRef } from "react";
import { uploadFile } from "../api";

export default function FileUpload({ setReview }) {
  const ref = useRef();

  const submit = async () => {
    const f = ref.current.files[0];
    if (!f) return alert("Pick a file first");

    try {
      const { data } = await uploadFile(f);
      console.log("RESPONSE DATA =", data);

      setReview(data.review); // <-- final fix

    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <input ref={ref} type="file" style={{ display: "block", marginBottom: 10 }} />
      <button onClick={submit}>Upload & Analyze</button>
    </div>
  );
}

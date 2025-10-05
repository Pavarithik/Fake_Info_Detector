// src/FileUpload.js
import React, { useState } from "react";

export default function FileUpload() {
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  // upload file
  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleFileSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setResult("Please choose a file first.");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://127.0.0.1:5000/detect", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setResult(JSON.stringify(data));
    } catch (err) {
      setResult("Network error: " + err.message);
    }
  };

  // send text
  const handleTextSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) {
      setResult("Please enter some text.");
      return;
    }
    try {
      const res = await fetch("http://127.0.0.1:5000/detect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      setResult(JSON.stringify(data));
    } catch (err) {
      setResult("Network error: " + err.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Upload image (AI-generated check)</h3>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      <button onClick={handleFileSubmit} style={{ marginLeft: 8 }}>
        Upload & Detect
      </button>

      <hr style={{ margin: "20px 0" }} />

      <h3>Check text</h3>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste news text here..."
        rows={6}
        style={{ width: "100%" }}
      />
      <button onClick={handleTextSubmit} style={{ marginTop: 8 }}>
        Send Text
      </button>

      <hr style={{ margin: "20px 0" }} />

      <h4>Result</h4>
      <pre style={{ background: "#f7f7f7", padding: 10 }}>{result}</pre>
    </div>
  );
}

import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [textInput, setTextInput] = useState("");
  const [textResult, setTextResult] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imageResult, setImageResult] = useState(null);
  const [loadingText, setLoadingText] = useState(false);
  const [loadingImage, setLoadingImage] = useState(false);

  // Handle text detection
  const handleTextSubmit = async () => {
    if (!textInput.trim()) return;
    setLoadingText(true);
    setTextResult(null);
    try {
      const response = await axios.post("http://127.0.0.1:8000/detect_text/", {
        text: textInput,
      });
      setTextResult(response.data);
    } catch (err) {
      console.error(err);
      setTextResult({ result: "Error detecting text." });
    }
    setLoadingText(false);
  };

  // Handle image detection
  const handleImageSubmit = async () => {
    if (!imageFile) return;
    setLoadingImage(true);
    setImageResult(null);
    const formData = new FormData();
    formData.append("file", imageFile);
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/detect_image/",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setImageResult(response.data);
    } catch (err) {
      console.error(err);
      setImageResult({ result: "Error detecting image." });
    }
    setLoadingImage(false);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>
          Fake <span className="highlight">News</span> Detector
        </h1>
      </header>

      <div className="welcome-box">
        <p>Welcome! This is your Fake News Detector.</p>
        <p>
          Enter text news or upload an image, and the system will detect if
          it's fake or real.
        </p>
      </div>

      {/* Text Detection */}
      <div className="section">
        <h2>Text News Detection</h2>
        <textarea
          placeholder="Paste your news text here..."
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
        />
        <button onClick={handleTextSubmit} disabled={loadingText}>
          {loadingText ? "Checking..." : "Check Text"}
        </button>
        {textResult && (
          <div className="result-box">
            <strong>Result:</strong> {textResult.result}
          </div>
        )}
      </div>

      {/* Image Detection */}
      <div className="section">
        <h2>Image News Detection</h2>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
        />
        <button onClick={handleImageSubmit} disabled={loadingImage}>
          {loadingImage ? "Checking..." : "Check Image"}
        </button>
        {imageResult && (
          <div className="result-box">
            <strong>Result:</strong> {imageResult.result} <br />
            <em>Filename: {imageResult.filename}</em>
          </div>
        )}
      </div>

      <footer>
        <p>Fake News Detector &copy; 2025</p>
      </footer>
    </div>
  );
}

export default App;

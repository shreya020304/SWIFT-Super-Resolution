import React, { useState } from "react";
import ImageRenderer from "./imageRenderer";

const Upload = () => {

  const [preview, setPreview] = useState(null);
  const [image, setImage] = useState(null);
  const [scale, setScale] = useState(2);
  const [generatedImage, setGeneratedImage] = useState(null);
  const [bicubicImage, setBicubicImage] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleUpload() {

    setLoading(true);

    const formData = new FormData();
    formData.append("image", image);
    formData.append("scale", scale);

    try {

      /* BICUBIC REQUEST */

      let response = await fetch("http://127.0.0.1:8000/bicubic", {
        method: "POST",
        body: formData
      });

      let blob = await response.blob();
      let imageUrl = URL.createObjectURL(blob);

      setBicubicImage(imageUrl);


      /* SWIFT REQUEST */

      response = await fetch("http://127.0.0.1:8000/swift", {
        method: "POST",
        body: formData
      });

      blob = await response.blob();
      imageUrl = URL.createObjectURL(blob);

      setGeneratedImage(imageUrl);

    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  }

  return (

    <div className="container">

      <h2 className="title">Upload Image</h2>

      <div className="upload-box">

        {/* Choose Image */}
        <div className="upload-row">

          <label className="upload-label">Choose Image</label>

          <input
            type="file"
            className="file-input"
            onChange={(e) => {
              const file = e.target.files[0];
              setImage(file);
              setPreview(URL.createObjectURL(file));
            }}
          />

        </div>


        {/* Scale */}
        <div className="upload-row">

          <label className="upload-label">Scale</label>

          <select
            className="scale-select"
            value={scale}
            onChange={(e) => setScale(e.target.value)}
          >
            <option value={2}>2x</option>
            <option value={3}>3x</option>
            <option value={4}>4x</option>
          </select>

        </div>


        {/* Upload Button */}
        {!loading && (
          <button
            className="upload-button"
            onClick={handleUpload}
            disabled={!image}
          >
            Upload
          </button>
        )}


        {/* Loader */}
        {loading && (
          <div className="loading-box">
            <div className="loader"></div>
            <p>Please wait, upscaling image...</p>
          </div>
        )}

      </div>


      {/* Images */}

      <div className="preview-layout">

  {/* TOP IMAGE */}

  <div className="top-preview">

    <ImageRenderer
      title="Input Image"
      image={preview}
    />

  </div>


  {/* BOTTOM ROW */}

  <div className="bottom-preview-row">

    <ImageRenderer
      title="Bicubic Output"
      image={bicubicImage}
    />

    <ImageRenderer
      title="SWIFT Output"
      image={generatedImage}
    />

  </div>

</div>

    </div>
  );

};

export default Upload;
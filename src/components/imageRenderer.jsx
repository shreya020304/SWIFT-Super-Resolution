import React, { useState } from "react";

const ImageRenderer = ({ title, image }) => {

  const [dimensions, setDimensions] = useState(null);

  if (!image) return null;

  const handleLoad = (e) => {
    const { naturalWidth, naturalHeight } = e.target;
    setDimensions(`${naturalWidth} × ${naturalHeight}`);
  };

  return (

    <div className="image-box">

      <h3 className="image-title">
        {title}
      </h3>

      {dimensions && (
        <p className="image-size">
          {dimensions}
        </p>
      )}

      <img
        src={image}
        alt={title}
        onLoad={handleLoad}
        className="result-image"
      />

    </div>

  );
};

export default ImageRenderer;
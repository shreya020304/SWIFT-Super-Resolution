import React from "react";
import "./about.css";

function About() {

  return (

    <div id="about-section" className="about-container">

  <h1>About The Project</h1>

  <p>
    Single Image Super Resolution (SISR) is a fundamental problem
    in computer vision that focuses on reconstructing a high-resolution
    image from a single low-resolution input image.
  </p>

  <p>
    High-quality images are essential in applications such as
    surveillance systems, medical imaging, satellite imaging,
    and mobile photography. However, images captured in real-world
    scenarios often suffer from degradation caused by low-resolution
    sensors, compression, noise, and environmental conditions.
    These issues result in the loss of important visual details,
    making accurate analysis and interpretation difficult.
  </p>

  <p>
    Traditional interpolation methods such as nearest neighbour,
    bilinear, and bicubic interpolation are computationally simple
    but often produce blurred outputs and fail to recover
    high-frequency image details.
  </p>

  <p>
    Deep learning-based approaches using Convolutional Neural
    Networks (CNNs), including SRCNN and EDSR, significantly
    improved super-resolution performance by learning complex
    mappings between low-resolution and high-resolution images.
    However, CNN-based models mainly focus on local feature extraction
    and struggle to capture long-range dependencies.
  </p>

  <p>
    Transformer-based models such as SwinIR address this limitation
    using attention mechanisms to capture global image relationships.
    Although these models generate high-quality outputs with better
    structural consistency, they require high computational resources
    and memory, making them less suitable for real-time applications.
  </p>

  <p>
    Frequency-domain approaches based on Fourier Transform provide
    an efficient way to preserve high-frequency information such as
    edges and textures. Fast Fourier Convolution (FFC) combines
    frequency-domain processing with convolutional operations to
    improve global feature extraction efficiency.
  </p>

  <p>
    To overcome these limitations, this project introduces
    <strong> SWIFT (Swin-Fourier Integrated Transformer) </strong>,
    a lightweight and efficient hybrid model for Single Image
    Super Resolution.
  </p>

  <p>
    The proposed architecture combines SwinV2 Transformer blocks
    with Fast Fourier Convolutions to achieve a balance between
    image quality and computational efficiency. The model follows
    a three-stage pipeline:
  </p>

  <ul>
    <li>Shallow Feature Extraction using Convolutional Layers</li>
    <li>Deep Feature Extraction using Transformer and Frequency Modules</li>
    <li>Image Reconstruction using Upsampling Techniques</li>
  </ul>

  <p>
    A major contribution of this work is the introduction of
    Residual Frequency Blocks (RFB), which help preserve
    high-frequency image details while maintaining lightweight
    computation.
  </p>

  <p>
    Experimental analysis shows that SWIFT reduces model parameters
    by nearly 33.55% and improves inference speed by up to 60%
    compared to existing transformer-based approaches, while still
    maintaining competitive image quality.
  </p>

  <p>
    In addition to the model, a web-based application is developed
    to provide seamless user interaction. Users can upload
    low-resolution images, process them through the SWIFT model,
    and download enhanced high-resolution outputs.
  </p>

  <p>
    Overall, SWIFT provides an efficient and scalable solution
    for image super resolution by integrating transformer-based
    learning with frequency-domain processing, making it suitable
    for real-time and resource-constrained environments.
  </p>

    </div>

  );
}

export default About;
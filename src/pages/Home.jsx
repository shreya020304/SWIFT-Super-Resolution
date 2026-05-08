import React from "react";

import Hero from "../components/hero";

import Upload from "../components/upload";

function Home() {

  return (

    <main className="home-container">

      {/* Hero Section */}

      <section className="hero-section">

        <Hero />

      </section>


      {/* Upload Section */}

      <section className="upload-section">

        <Upload />

      </section>

    </main>

  );

}

export default Home;
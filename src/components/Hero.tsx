import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-8 mb-4 mb-lg-0">
            <h1 className="hero-title">
              20 years of digital transformation in<br />public service delivery
              <span>It's possible.</span>
            </h1>
            <p className="hero-subtitle">
              Catalysts. Ecosystem enablers. Problem Solvers. <br />
              At eGov, we're driven by the power of open digital infrastructure and ecosystems to enable governments deliver accessible, inclusive and transparent services to every citizen.
            </p>
            <div className="d-flex flex-wrap gap-3 mt-4">
              <a href="#" className="btn btn-custom-primary">Our Approach</a>
              <a href="#" className="btn btn-custom-outline">Our Impact</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

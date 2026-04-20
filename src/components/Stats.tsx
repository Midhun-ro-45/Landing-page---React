import React from 'react';

const Stats: React.FC = () => {
  return (
    <section className="stats-section">
      <div className="container stats-content">
        <div className="row">
          <div className="col-12 mb-4">
            <div className="stats-large">1,000,000,100+</div>
            <p className="mb-0 fs-5">interactions on open source digital platforms</p>
            <p className="opacity-75">across 5+ countries</p>
          </div>
        </div>
        <div className="row mt-5">
          <div className="col-md-6 mb-4 mb-md-0 stat-box">
            <h3>1 Billion+</h3>
            <p>citizens supported</p>
            <small>via our open source tech platform</small>
          </div>
          <div className="col-md-6 stat-box">
            <h3>50+ partners</h3>
            <p>driving change on the ground...</p>
            <small>and building deep implementation capacity</small>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;

import React from 'react';

const DigitPlatform: React.FC = () => {
  return (
    <section className="digit-section" style={{ backgroundColor: '#051433', overflow: 'hidden', position: 'relative' }}>
      <div className="row g-0 align-items-center position-relative min-vh-75">
        <div className="col-lg-6 position-relative z-1 py-5">
          <div className="digit-content container px-4 px-lg-5 ms-lg-auto" style={{ maxWidth: '650px', marginRight: 0, paddingTop: '60px', paddingBottom: '60px' }}>
            <div className="mb-4">
              <img src="https://placehold.co/240x60/051433/ffffff?text=DIGIT+by+eGov+Foundation" alt="DIGIT Logo" className="img-fluid" style={{ height: '55px' }} />
            </div>
            <div>
              <h2 className="mb-1 text-white" style={{ fontWeight: 300, fontSize: '2.2rem' }}>Our open source</h2>
              <h2 className="fw-bold text-white mb-4" style={{ fontSize: '2.8rem', lineHeight: 1.2 }}>technology-for-good<br />platform</h2>
              <p className="mb-5" style={{ fontSize: '0.95rem', lineHeight: 1.6, maxWidth: '480px', color: '#d0d5e0' }}>
                DIGIT, short for Digital Infrastructure for Governance, Inclusion and Transformation is eGov's open-source platform with reusable building blocks and shared data registries that can be used to build solutions in multiple sectors.
              </p>
              <a href="#" className="btn bg-white rounded-pill px-4 py-2 fw-medium text-dark" style={{ fontSize: '0.9rem', color: '#0a1c3c !important' }}>Explore the platform</a>
            </div>
          </div>
        </div>

        <div className="col-lg-6 position-absolute end-0 top-0 h-100 d-none d-lg-block z-0">
          <div style={{ background: "url('https://egov-website-content.s3.ap-south-1.amazonaws.com/wp-content/uploads/2025/12/22154549/DIGIT-Image-Only.png') center right / cover no-repeat", height: '100%', width: '100%', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '40%', height: '100%', background: 'linear-gradient(to right, #051433 0%, rgba(5,20,51,0) 100%)' }}></div>
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '35%', background: 'linear-gradient(to bottom, rgba(5,20,51,0) 0%, #051433 100%)' }}></div>
          </div>
        </div>

        <div className="col-12 d-block d-lg-none p-0">
          <div style={{ height: '400px', background: "url('https://placehold.co/800x600/051433/a0c4d9?text=Woman+Using+Phone') center top / cover no-repeat", position: 'relative' }}>
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '150px', background: 'linear-gradient(to bottom, rgba(5,20,51,0) 0%, #051433 100%)' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DigitPlatform;

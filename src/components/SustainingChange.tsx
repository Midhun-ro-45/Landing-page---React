import React from 'react';

const SustainingChange: React.FC = () => {
  return (
    <section className="sustaining-change" style={{ backgroundColor: '#ffffff', padding: '100px 0' }}>
      <div className="container">
        <h2 className="text-center mb-4" style={{ fontWeight: 300, fontSize: '2.4rem', color: '#5a6473' }}>
          20 years of reimagining for citizens and
          <br />
          <span className="fw-bold" style={{ color: 'var(--dark-blue)', fontSize: '3.2rem', background: "url('https://e8f4f8')", position: 'relative' }}>
            <span style={{ position: 'relative', zIndex: 1 }}>sustaining change</span>
            <span style={{ position: 'absolute', bottom: '5px', left: '-5%', width: '110%', height: '25px', backgroundColor: '#d1ecf1', zIndex: 0, opacity: 0.7, borderRadius: '4px' }}></span>
          </span>
        </h2>
        <p className="sustaining-desc text-center mx-auto" style={{ fontSize: '0.95rem', color: '#6c757d', lineHeight: 1.8, maxWidth: '850px' }}>
          Technology is powerful, but is only one piece of the puzzle, when it comes to enhancing the quality of life for every citizen. To have sustainable impact at scale, the collective energy of local networks to solve local problems needs to be tapped into. Our partners & networks bring this collective energy to life. The ecosystem already exists; our task is to facilitate and amplify their efforts. For 20 years, we've been turning small steps into lasting, meaningful change, so that no citizen is left behind.
        </p>

        <div className="row justify-content-center g-4 mt-5">
          <div className="col-md-5">
            <div className="video-card rounded-4 position-relative" style={{ backgroundColor: '#eeeeee', overflow: 'hidden', height: '350px' }}>
              <img src="https://placehold.co/600x450/eeeeee/888888?text=Man+Portrait+1" alt="Leveraging technology video" style={{ objectFit: 'contain', objectPosition: 'bottom', height: '100%', width: '100%' }} />

              <div className="position-absolute" style={{ bottom: '30px', left: '30px', display: 'flex', alignItems: 'center' }}>
                <div style={{ background: 'rgba(255,255,255,1)', padding: '12px 15px', borderLeft: '4px solid #1a73e8', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', borderRadius: '4px' }}>
                  <p className="mb-0 fw-medium" style={{ color: '#4da4e0', fontSize: '0.85rem', lineHeight: 1.4 }}>
                    <span style={{ fontSize: '1.2em', verticalAlign: 'top' }}>&ldquo;</span>Leveraging technology<br />for sustainable<br />development<span style={{ fontSize: '1.2em', verticalAlign: 'bottom' }}>&rdquo;</span>
                  </p>
                </div>
                <a href="#" className="text-danger ms-2 position-relative" style={{ marginLeft: '-15px !important', zIndex: 5 }}>
                  <i className="fas fa-play-circle fs-3 bg-white rounded-circle shadow-sm"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-5">
            <div className="video-card rounded-4 position-relative" style={{ backgroundColor: '#eeeeee', overflow: 'hidden', height: '350px' }}>
              <img src="https://placehold.co/600x450/eeeeee/888888?text=Man+Portrait+2" alt="Digitising civic services video" style={{ objectFit: 'contain', objectPosition: 'bottom', height: '100%', width: '100%' }} />

              <div className="position-absolute" style={{ bottom: '30px', left: '30px', display: 'flex', alignItems: 'center' }}>
                <div style={{ background: 'rgba(255,255,255,1)', padding: '12px 15px', borderLeft: '4px solid #1a73e8', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', borderRadius: '4px' }}>
                  <p className="mb-0 fw-medium" style={{ color: '#4da4e0', fontSize: '0.85rem', lineHeight: 1.4 }}>
                    <span style={{ fontSize: '1.2em', verticalAlign: 'top' }}>&ldquo;</span>Digitising civic<br />services for better life<span style={{ fontSize: '1.2em', verticalAlign: 'bottom' }}>&rdquo;</span>
                  </p>
                </div>
                <a href="#" className="text-danger ms-2 position-relative" style={{ marginLeft: '-15px !important', zIndex: 5 }}>
                  <i className="fas fa-play-circle fs-3 bg-white rounded-circle shadow-sm"></i>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-5 pt-4">
          <a href="#" className="btn btn-outline-secondary rounded-pill px-5 text-dark" style={{ borderColor: '#ccc', fontWeight: 500 }}>About Us</a>
        </div>
      </div>
    </section>
  );
};

export default SustainingChange;

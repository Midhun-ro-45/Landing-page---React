import React from 'react';

const Approaches: React.FC = () => {
  return (
    <section className="approaches-section" style={{ backgroundColor: '#f6f9fc' }}>
      <div className="container">
        <div className="bg-white rounded-4 p-4 p-lg-5 shadow-sm">
          <div className="row align-items-center">
            <div className="col-lg-4 mb-5 mb-lg-0 pe-lg-4">
              <h2 className="mb-5" style={{ fontWeight: 300, fontSize: '2.2rem', color: '#5a6473', lineHeight: 1.2 }}>
                Big problems need <br />
                <span className="text-dark-blue fw-bold" style={{ fontSize: '3.2rem' }}>bold approaches</span>
              </h2>

              <div className="nav flex-column nav-pills approaches-tabs" id="v-pills-tab" role="tablist" aria-orientation="vertical">
                <button className="nav-link active" id="v-pills-health-tab" data-bs-toggle="pill" data-bs-target="#v-pills-health" type="button" role="tab" aria-controls="v-pills-health" aria-selected="true">Public Health</button>
                <button className="nav-link" id="v-pills-finance-tab" data-bs-toggle="pill" data-bs-target="#v-pills-finance" type="button" role="tab" aria-controls="v-pills-finance" aria-selected="false">Public Finance</button>
                <button className="nav-link" id="v-pills-gov-tab" data-bs-toggle="pill" data-bs-target="#v-pills-gov" type="button" role="tab" aria-controls="v-pills-gov" aria-selected="false">Local Governance</button>
                <button className="nav-link" id="v-pills-water-tab" data-bs-toggle="pill" data-bs-target="#v-pills-water" type="button" role="tab" aria-controls="v-pills-water" aria-selected="false">Water & Sanitation</button>
              </div>
            </div>

            <div className="col-lg-8">
              <div className="tab-content" id="v-pills-tabContent">
                <div className="tab-pane fade show active" id="v-pills-health" role="tabpanel" aria-labelledby="v-pills-health-tab">
                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="approach-card approach-card-bg-1 position-relative">
                        <h3>210+</h3>
                        <p className="mb-4">cities LIVE with<br />10BedICU across<br />India</p>
                        <div>
                          <a href="#" className="btn bg-white rounded-pill px-4 py-1 text-dark" style={{ fontSize: '0.85rem', fontWeight: 500 }}>Read More</a>
                        </div>
                        <div className="mt-4 text-center" style={{ marginBottom: '-30px' }}>
                          <img src="https://placehold.co/300x250/4db6ac/ffffff?text=Hospital+Bed" className="img-fluid" alt="Hospital Bed" />
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="approach-card approach-card-bg-2 position-relative">
                        <h3>2 Bn</h3>
                        <p className="mb-4">COVID-19<br />vaccination<br />certificates issued</p>
                        <div>
                          <a href="#" className="btn bg-white rounded-pill px-4 py-1 text-dark" style={{ fontSize: '0.85rem', fontWeight: 500 }}>Read More</a>
                        </div>
                        <div className="mt-4 text-center" style={{ marginBottom: '-30px' }}>
                          <img src="https://placehold.co/300x250/199CDA/ffffff?text=Vaccine+Cert" className="img-fluid" alt="Vaccine" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Approaches;

import React from 'react';

const Supporters: React.FC = () => {
  return (
    <section className="supporters-section" style={{ padding: '100px 0', borderTop: 'none', backgroundColor: '#ffffff' }}>
      <div className="container text-center">
        <h2 className="mb-5" style={{ fontWeight: 300, fontSize: '2.2rem', color: '#111' }}>Our <span style={{ fontWeight: 700, color: '#0a1c3c' }}>Supporters</span></h2>
        
        <div className="d-flex justify-content-center align-items-center flex-wrap gap-md-5 gap-4 mt-5 px-lg-5">
          <img src="https://placehold.co/130x40/ffffff/aaaaaa?text=Co-Develop" className="img-fluid" style={{ opacity: 0.5, maxHeight: '25px', transition: 'opacity 0.3s' }} onMouseOver={(e) => (e.currentTarget.style.opacity = '1')} onMouseOut={(e) => (e.currentTarget.style.opacity = '0.5')} alt="Co-Develop" />
          <img src="https://placehold.co/160x40/ffffff/aaaaaa?text=Nilekani+Philanthropies" className="img-fluid" style={{ opacity: 0.5, maxHeight: '25px', transition: 'opacity 0.3s' }} onMouseOver={(e) => (e.currentTarget.style.opacity = '1')} onMouseOut={(e) => (e.currentTarget.style.opacity = '0.5')} alt="Nilekani Philanthropies" />
          <img src="https://placehold.co/130x40/ffffff/aaaaaa?text=Tata+Trusts" className="img-fluid" style={{ opacity: 0.5, maxHeight: '25px', transition: 'opacity 0.3s' }} onMouseOver={(e) => (e.currentTarget.style.opacity = '1')} onMouseOut={(e) => (e.currentTarget.style.opacity = '0.5')} alt="Tata Trusts" />
          <img src="https://placehold.co/160x40/ffffff/aaaaaa?text=Gates+Foundation" className="img-fluid" style={{ opacity: 0.5, maxHeight: '25px', transition: 'opacity 0.3s' }} onMouseOver={(e) => (e.currentTarget.style.opacity = '1')} onMouseOut={(e) => (e.currentTarget.style.opacity = '0.5')} alt="Bill & Melinda Gates Foundation" />
          <img src="https://placehold.co/150x40/ffffff/aaaaaa?text=Omidyar+Network" className="img-fluid" style={{ opacity: 0.5, maxHeight: '25px', transition: 'opacity 0.3s' }} onMouseOver={(e) => (e.currentTarget.style.opacity = '1')} onMouseOut={(e) => (e.currentTarget.style.opacity = '0.5')} alt="Omidyar Network" />
        </div>
      </div>
    </section>
  );
};

export default Supporters;

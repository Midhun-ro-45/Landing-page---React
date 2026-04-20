import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getLatestNews } from '../api/newsApi';
import type { Post } from '../types';

const LatestNews: React.FC = () => {
  const { data: posts, isLoading, isError, error } = useQuery<Post[], Error>({
    queryKey: ['latestNews'],
    queryFn: getLatestNews,
  });

  return (
    <section className="news-section bg-white">
      <div className="container">
        <h2 className="fw-bold mb-4">Latest at <span className="text-dark-blue">eGov</span></h2>

        <div className="filter-container">
          <button className="filter-btn active">All Notes</button>
          <button className="filter-btn">Press Release</button>
          <button className="filter-btn">Whitepapers</button>
          <button className="filter-btn">Case Studies</button>
          <button className="filter-btn">Blogs & Op-Eds</button>
          <button className="filter-btn">Annual Reports</button>
          <button className="filter-btn">In the News</button>
          <button className="filter-btn">Newsletters</button>
        </div>

        {isLoading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : isError ? (
          <div className="alert alert-danger text-center">
            Error fetching news: {error.message}
          </div>
        ) : (
          <div className="row g-4">
            {posts?.map((post) => (
              <div className="col-md-4" key={post.id}>
                <div className="news-card">
                  <img src={`https://placehold.co/400x250/e0e0e0/333333?text=Dummy+Img+${post.id}`} alt={`News article ${post.id}`} />
                  <div className="news-card-body">
                    <h3 className="news-card-title text-truncate">{post.title}</h3>
                    <p className="news-card-meta"><i className="far fa-calendar-alt me-2"></i> 20 Oct 2026 | 5 min read</p>
                    <p className="text-muted small" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {post.body}
                    </p>
                    <div className="mt-3 d-flex gap-2 flex-wrap">
                      <span className="badge text-bg-light border text-muted">Update</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-5">
          <a href="#" className="btn btn-custom-outline px-5">View All</a>
        </div>
      </div>
    </section>
  );
};

export default LatestNews;

import React, { useState } from 'react';
import './App.css';

const genres = ['Action', 'Drama', 'Comedy', 'Sci-Fi', 'Thriller'];
const statuses = ['Watched', 'Watching', 'Plan to Watch'];

const App = () => {
  const totalStars = 5;

  const [form, setForm] = useState({
    movieTitle: '',
    reviewer: '',
    genre: 'Action',
    status: 'Watched',
    watchDate: '',
    headline: '',
    review: '',
    recommend: true,
    rating: 0,
  });

  const [hoverRating, setHoverRating] = useState(0);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      updateField('rating', Math.min(form.rating + 1, totalStars));
    }

    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      updateField('rating', Math.max(form.rating - 1, 0));
    }

    if (e.key >= '1' && e.key <= '5') {
      updateField('rating', Number(e.key));
    }
  };

  return (
    <div className="app">
      <div className="review-panel">
        <div className="panel-header">
          <p className="eyebrow">Movie journal</p>
          <h1>Movie Review Panel</h1>
          <p className="subtitle">
            Rate a movie, add your thoughts, and track your watch status.
          </p>
        </div>

        <div className="panel-grid">
          <form className="review-form">
            <section className="form-section">
              <h2>Movie details</h2>

              <label className="field">
                <span>Movie title</span>
                <input
                  type="text"
                  placeholder="Interstellar"
                  value={form.movieTitle}
                  onChange={(e) => updateField('movieTitle', e.target.value)}
                />
              </label>

              <label className="field">
                <span>Your name</span>
                <input
                  type="text"
                  placeholder="Alex"
                  value={form.reviewer}
                  onChange={(e) => updateField('reviewer', e.target.value)}
                />
              </label>

              <div className="field">
                <span>Genre</span>
                <div className="chip-row">
                  {genres.map((genre) => (
                    <button
                      type="button"
                      key={genre}
                      className={`chip ${form.genre === genre ? 'active' : ''}`}
                      onClick={() => updateField('genre', genre)}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field">
                <span>Watch status</span>
                <div className="chip-row">
                  {statuses.map((status) => (
                    <button
                      type="button"
                      key={status}
                      className={`chip ${form.status === status ? 'active' : ''}`}
                      onClick={() => updateField('status', status)}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <label className="field">
                <span>Watch date</span>
                <input
                  type="date"
                  value={form.watchDate}
                  onChange={(e) => updateField('watchDate', e.target.value)}
                />
              </label>
            </section>

            <section className="form-section">
              <h2>Your rating</h2>

              <div className="rating-box">
                <div
                  className="stars-container"
                  role="slider"
                  aria-label="Movie rating"
                  aria-valuemin={0}
                  aria-valuemax={5}
                  aria-valuenow={form.rating}
                  tabIndex={0}
                  onKeyDown={handleKeyDown}
                  onMouseLeave={() => setHoverRating(0)}
                >
                  {[...Array(totalStars)].map((_, index) => {
                    const starIndex = index + 1;
                    const isFilled = starIndex <= (hoverRating || form.rating);

                    return (
                      <button
                        type="button"
                        key={starIndex}
                        className={`star ${isFilled ? 'filled' : 'empty'}`}
                        onClick={() => updateField('rating', starIndex)}
                        onMouseEnter={() => setHoverRating(starIndex)}
                        aria-label={`${starIndex} star${starIndex > 1 ? 's' : ''}`}
                      >
                        ★
                      </button>
                    );
                  })}
                </div>

                <p className="helper-text">
                  Use mouse, arrow keys, or number keys 1–5.
                </p>

                <div className="rating-display">
                  <span className="rating-number">{form.rating}</span>
                  <span className="rating-label"> / 5 rating</span>
                </div>
              </div>
            </section>

            <section className="form-section">
              <h2>Your thoughts</h2>

              <label className="field">
                <span>Review headline</span>
                <input
                  type="text"
                  placeholder="A visually stunning sci-fi epic"
                  value={form.headline}
                  onChange={(e) => updateField('headline', e.target.value)}
                />
              </label>

              <label className="field">
                <span>Short review</span>
                <textarea
                  rows="5"
                  maxLength="220"
                  placeholder="What stood out to you? Story, acting, soundtrack, pacing..."
                  value={form.review}
                  onChange={(e) => updateField('review', e.target.value)}
                />
              </label>

              <label className="toggle">
                <input
                  type="checkbox"
                  checked={form.recommend}
                  onChange={(e) => updateField('recommend', e.target.checked)}
                />
                <span>I recommend this movie</span>
              </label>
            </section>

            <button type="button" className="submit-btn">
              Save Review
            </button>
          </form>

          <aside className="preview-card">
            <p className="preview-label">Live preview</p>
            <h3>{form.movieTitle || 'Untitled movie'}</h3>
            <p className="preview-meta">
              {form.genre} • {form.status}
            </p>

            <div className="preview-rating">
              {'★'.repeat(form.rating)}
              {'☆'.repeat(totalStars - form.rating)}
            </div>

            <p className="preview-headline">
              {form.headline || 'Your review headline will appear here.'}
            </p>

            <p className="preview-review">
              {form.review || 'Your short review will appear here once you start typing.'}
            </p>

            <div className="preview-footer">
              <span>{form.reviewer || 'Anonymous reviewer'}</span>
              <span>{form.watchDate || 'No date selected'}</span>
            </div>

            <div className={`recommend-badge ${form.recommend ? 'yes' : 'no'}`}>
              {form.recommend ? 'Recommended' : 'Not recommended'}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default App;
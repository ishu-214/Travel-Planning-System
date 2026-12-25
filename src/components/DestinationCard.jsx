import { Link } from 'react-router-dom';
import { Heart, MapPin, Star, ArrowRight, Clock } from 'lucide-react';
import { useTravel } from '../context/TravelContext';

export default function DestinationCard({ destination }) {
  const { favorites, toggleFavorite } = useTravel();
  const isFav = favorites.includes(destination.id);

  return (
    <article className="media-card">
      <div className="media-card-img-wrap">
        <img
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          className="media-card-img"
        />
        <div className="media-card-top-left">
          <span className="badge badge-glass">{destination.category}</span>
        </div>
        <div className="media-card-top-right">
          <button
            type="button"
            className={`fav-btn ${isFav ? 'active' : ''}`}
            onClick={() => toggleFavorite(destination.id, destination.name)}
            aria-label={isFav ? 'Remove from favorites' : 'Save destination'}
          >
            <Heart size={17} fill={isFav ? '#ef4444' : 'none'} />
          </button>
        </div>
      </div>

      <div className="media-card-content">
        <div className="media-card-meta">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <MapPin size={14} color="var(--primary-600)" />
            {destination.country}
          </span>
          <span className="rating-pill">
            <Star size={13} />
            {destination.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="media-card-title">{destination.name}</h3>
        <p className="media-card-desc">{destination.tagline}</p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'var(--text-subtle)' }}>
          <Clock size={13} />
          Ideal for {destination.recommendedDays} days • Best: {destination.bestTime}
        </div>

        <div className="media-card-footer">
          <div className="price-block">
            <span className="price-label">From</span>
            <span className="price-value">
              ${destination.priceFrom.toLocaleString()}
              <span> / person</span>
            </span>
          </div>
          <Link to={`/destinations/${destination.id}`} className="btn btn-secondary btn-sm">
            Explore
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}

import { useNavigate } from 'react-router-dom';
import { Clock, MapPin, Star } from 'lucide-react';
import { useTravel } from '../context/TravelContext';

export default function ActivityCard({ activity }) {
  const { startCheckout } = useTravel();
  const navigate = useNavigate();

  const handleBook = () => {
    startCheckout({
      itemType: 'Activity',
      title: activity.title,
      location: activity.location,
      dateRange: 'May 16, 2027',
      nights: 1,
      guests: 2,
      unitPrice: activity.price,
      image: activity.image,
    });
    navigate('/checkout');
  };

  return (
    <article className="media-card">
      <div className="media-card-img-wrap">
        <img src={activity.image} alt={activity.title} className="media-card-img" />
        <div className="media-card-top-left">
          <span className="badge badge-glass">{activity.category}</span>
        </div>
      </div>

      <div className="media-card-content">
        <div className="media-card-meta">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <MapPin size={14} color="var(--primary-600)" />
            {activity.location}
          </span>
          <span className="rating-pill">
            <Star size={13} />
            {activity.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="media-card-title">{activity.title}</h3>
        <p className="media-card-desc">{activity.description}</p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-subtle)' }}>
          <Clock size={14} color="var(--primary-600)" />
          Duration: {activity.duration} • {activity.reviews} reviews
        </div>

        <div className="media-card-footer">
          <div className="price-block">
            <span className="price-label">From</span>
            <span className="price-value">
              ${activity.price}
              <span> / guest</span>
            </span>
          </div>
          <button type="button" onClick={handleBook} className="btn btn-primary btn-sm">
            Reserve
          </button>
        </div>
      </div>
    </article>
  );
}

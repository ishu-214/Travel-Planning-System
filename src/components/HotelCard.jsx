import { useNavigate } from 'react-router-dom';
import { MapPin, Star, Sparkles } from 'lucide-react';
import { useTravel } from '../context/TravelContext';

export default function HotelCard({ hotel }) {
  const { startCheckout } = useTravel();
  const navigate = useNavigate();

  const handleBook = () => {
    startCheckout({
      itemType: 'Hotel',
      title: hotel.name,
      location: hotel.location,
      dateRange: 'May 14 – May 18, 2027',
      nights: 4,
      guests: 2,
      unitPrice: hotel.pricePerNight,
      image: hotel.image,
    });
    navigate('/checkout');
  };

  return (
    <article className="media-card">
      <div className="media-card-img-wrap">
        <img src={hotel.image} alt={hotel.name} className="media-card-img" />
        <div className="media-card-top-left">
          <span className="badge badge-glass">{hotel.type}</span>
        </div>
        <div className="media-card-top-right">
          <span className="badge badge-solid-blue">
            <Sparkles size={11} />
            {hotel.stars}-Star
          </span>
        </div>
      </div>

      <div className="media-card-content">
        <div className="media-card-meta">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <MapPin size={14} color="var(--primary-600)" />
            {hotel.location}
          </span>
          <span className="rating-pill">
            <Star size={13} />
            {hotel.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="media-card-title">{hotel.name}</h3>
        <p className="media-card-desc">{hotel.description}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {hotel.amenities.slice(0, 3).map((amenity) => (
            <span key={amenity} className="badge badge-blue">
              {amenity}
            </span>
          ))}
        </div>

        <div className="media-card-footer">
          <div className="price-block">
            <span className="price-label">Per night</span>
            <span className="price-value">
              ${hotel.pricePerNight}
              <span> / night</span>
            </span>
          </div>
          <button type="button" onClick={handleBook} className="btn btn-primary btn-sm">
            Book Stay
          </button>
        </div>
      </div>
    </article>
  );
}

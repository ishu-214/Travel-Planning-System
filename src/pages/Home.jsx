import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  MapPin,
  Search,
  Sparkles,
  Users,
  Wallet,
  ShieldCheck,
  Clock,
  Globe2,
  Compass,
  CheckCircle2,
  Wand2,
} from 'lucide-react';
import { DESTINATIONS, HERO_IMAGE, HOTELS } from '../services/mockData';
import DestinationCard from '../components/DestinationCard';
import HotelCard from '../components/HotelCard';

export default function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [travelDate, setTravelDate] = useState('2027-05-14');
  const [guests, setGuests] = useState('2');
  const [budget, setBudget] = useState('Moderate');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (budget) params.set('budget', budget);
    navigate(`/destinations?${params.toString()}`);
  };

  const popularDestinations = DESTINATIONS.slice(0, 6);
  const featuredHotels = HOTELS.filter((h) => h.featured).slice(0, 4);

  const whyChooseItems = [
    {
      icon: Sparkles,
      title: 'Hyper-Personalized AI',
      desc: 'Smart itineraries adapted to your pace, budget tier, travel style, and favorite experiences in seconds.',
    },
    {
      icon: ShieldCheck,
      title: 'Verified Stays & Perks',
      desc: 'Handpicked boutique resorts and coastal hotels with transparent nightly pricing and instant confirmation.',
    },
    {
      icon: Clock,
      title: 'Save Hours of Research',
      desc: 'Stop juggling dozens of browser tabs. Map daily schedules, travel buffers, and activity costs automatically.',
    },
    {
      icon: Globe2,
      title: 'Unified Trip Workspace',
      desc: 'Access saved itineraries, hotel bookings, local activities, and travel confirmations from any device.',
    },
  ];

  const steps = [
    {
      num: '01',
      title: 'Share Your Travel Style',
      desc: 'Choose your destination, dates, number of travelers, budget range, and interests in our guided planner.',
    },
    {
      num: '02',
      title: 'Generate Smart Itinerary',
      desc: 'TravelAI crafts a balanced day-by-day plan complete with scenic routes, dining ideas, and budget estimates.',
    },
    {
      num: '03',
      title: 'Customize & Book Stays',
      desc: 'Pick recommended hotels or activities, save your trip to your dashboard, and confirm everything in one checkout.',
    },
  ];

  return (
    <div id="top" className="fade-in">
      {/* HERO SECTION */}
      <section className="hero">
        <img
          src={HERO_IMAGE}
          alt="Sunlit Mediterranean coastal paradise"
          className="hero-bg-img"
        />
        <div className="hero-overlay" />
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={15} />
              Next-Generation AI Travel Concierge
            </div>
            <h1 className="hero-title">
              Plan unforgettable journeys with <span>intelligent calm</span>
            </h1>
            <p className="hero-subtitle">
              Discover breathtaking destinations, generate tailor-made day-by-day
              itineraries, and book curated hotels and experiences seamlessly —
              all inside TravelAI.
            </p>
            <div className="hero-cta-row">
              <Link to="/planner" className="btn btn-white btn-lg">
                <Wand2 size={18} />
                Plan with AI
              </Link>
              <Link to="/destinations" className="btn btn-outline-white btn-lg">
                Explore Destinations
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="hero-trust-row">
              <div className="hero-trust-item">
                <strong>120+</strong>
                <span>Curated Destinations</span>
              </div>
              <div className="hero-trust-item">
                <strong>48K+</strong>
                <span>AI Itineraries Created</span>
              </div>
              <div className="hero-trust-item">
                <strong>4.9/5</strong>
                <span>Traveler Satisfaction</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING DESTINATION SEARCH BAR */}
      <div className="container search-bar-shell">
        <form className="search-bar-card" onSubmit={handleSearch}>
          <div className="search-field">
            <MapPin size={20} className="search-field-icon" />
            <div className="search-field-body">
              <label htmlFor="hero-dest" className="search-field-label">
                Destination
              </label>
              <input
                id="hero-dest"
                type="text"
                className="search-field-input"
                placeholder="Santorini, Bali, Alps..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="search-field">
            <Calendar size={20} className="search-field-icon" />
            <div className="search-field-body">
              <label htmlFor="hero-date" className="search-field-label">
                Check-in
              </label>
              <input
                id="hero-date"
                type="date"
                className="search-field-input"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
              />
            </div>
          </div>

          <div className="search-field">
            <Users size={20} className="search-field-icon" />
            <div className="search-field-body">
              <label htmlFor="hero-guests" className="search-field-label">
                Travelers
              </label>
              <select
                id="hero-guests"
                className="search-field-input"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4+ Guests</option>
              </select>
            </div>
          </div>

          <div className="search-field">
            <Wallet size={20} className="search-field-icon" />
            <div className="search-field-body">
              <label htmlFor="hero-budget" className="search-field-label">
                Budget
              </label>
              <select
                id="hero-budget"
                className="search-field-input"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              >
                <option value="Budget">Budget</option>
                <option value="Moderate">Moderate</option>
                <option value="Luxury">Luxury</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-lg search-submit">
            <Search size={18} />
            Search
          </button>
        </form>
      </div>

      {/* POPULAR DESTINATIONS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">
                <Compass size={14} />
                Popular Destinations
              </div>
              <h2 className="section-title">Trending escapes around the globe</h2>
              <p className="section-subtitle">
                Iconic coastlines, alpine sanctuaries, and timeless cultural
                capitals curated for seamless travel planning.
              </p>
            </div>
            <Link to="/destinations" className="btn btn-outline">
              View All Destinations
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {popularDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      {/* AI TRIP PLANNING CTA */}
      <section className="section-sm">
        <div className="container">
          <div className="ai-cta-banner">
            <div style={{ position: 'relative', zIndex: 2 }}>
              <div
                className="hero-badge"
                style={{ marginBottom: 16, background: 'rgba(255,255,255,0.16)' }}
              >
                <Sparkles size={14} />
                AI-Powered Trip Architect
              </div>
              <h2>Turn your dream destination into a day-by-day plan in seconds</h2>
              <p>
                Tell TravelAI your travel dates, preferred pace, and budget. Our
                planner balances sightseeing, dining, rest breaks, and hotel
                picks so every morning feels effortless.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Link to="/planner" className="btn btn-white btn-lg">
                  <Sparkles size={18} />
                  Start Planning Free
                </Link>
                <Link to="/itinerary" className="btn btn-outline-white btn-lg">
                  View Sample Itinerary
                </Link>
              </div>
            </div>

            <div className="ai-preview-card" aria-label="Sample AI itinerary preview">
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#dbeafe' }}>
                Sample Generated Plan • Santorini
              </div>
              <div className="ai-preview-step">
                <span className="day-tag">Day 1</span>
                <span>Fira to Oia cliff walk & sunset dinner</span>
              </div>
              <div className="ai-preview-step">
                <span className="day-tag">Day 2</span>
                <span>Private caldera catamaran & hot springs</span>
              </div>
              <div className="ai-preview-step">
                <span className="day-tag">Day 3</span>
                <span>Volcanic vineyard tasting & Akrotiri</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#e0f2fe', paddingTop: 4 }}>
                <CheckCircle2 size={16} color="#86efac" />
                Budget matched • Hotel & activities ready
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED HOTELS */}
      <section className="section section-tint">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">
                <Sparkles size={14} />
                Featured Hotels
              </div>
              <h2 className="section-title">Handpicked stays with serene views</h2>
              <p className="section-subtitle">
                From cliffside infinity suites to overwater villas, reserve
                verified properties tailored to your itinerary.
              </p>
            </div>
            <Link to="/hotels" className="btn btn-outline">
              Explore All Hotels
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-4">
            {featuredHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE TRAVELAI */}
      <section className="section section-white">
        <div className="container">
          <div className="section-header-center">
            <div className="section-eyebrow">Why Choose TravelAI</div>
            <h2 className="section-title">
              Thoughtful technology built for effortless travel
            </h2>
            <p className="section-subtitle">
              We combine intelligent itinerary generation with refined booking
              workflows so planning feels just as inspiring as the journey.
            </p>
          </div>

          <div className="grid-4">
            {whyChooseItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="feature-card">
                  <div className="feature-icon-box">
                    <Icon size={24} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section section-tint">
        <div className="container">
          <div className="section-header-center">
            <div className="section-eyebrow">How It Works</div>
            <h2 className="section-title">From idea to confirmed itinerary in 3 steps</h2>
            <p className="section-subtitle">
              No complicated spreadsheets or guesswork. TravelAI guides you from
              early inspiration to seamless departure.
            </p>
          </div>

          <div className="grid-3">
            {steps.map((step) => (
              <div key={step.num} className="step-card">
                <div className="step-num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

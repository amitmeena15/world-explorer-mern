import {
  ArrowLeft,
  Globe2,
  MapPin,
  Users,
  Landmark,
  ExternalLink,
  Languages,
  Coins,
  Clock3,
  Ruler,
  Flag,
  Building2
} from 'lucide-react';

import {
  getTouristPlaces,
  getTouristPlaceMapUrl
} from '../data/touristPlaces';

const numberFormat = new Intl.NumberFormat('en-US');

function formatList(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return 'N/A';
  }

  return items.filter(Boolean).join(', ') || 'N/A';
}

function formatCurrencies(currencies) {
  if (!Array.isArray(currencies) || currencies.length === 0) {
    return 'N/A';
  }

  return currencies
    .map((currency) => {
      if (!currency?.name) return null;

      return currency.symbol
        ? `${currency.name} (${currency.symbol})`
        : currency.name;
    })
    .filter(Boolean)
    .join(', ') || 'N/A';
}

export default function CountryDetails({ country, onBack }) {
  if (!country) return null;

  const places = getTouristPlaces(country.code);

  const isIndia =
    country.code === 'IN' || country.code === 'IND';

  const mapUrl =
    country.mapUrl ||
    'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(country.name);

  return (
    <section className="country-details">

      {/* BACK BUTTON */}
      <button
        type="button"
        className="secondary-button"
        onClick={onBack}
      >
        <ArrowLeft size={18} />
        Back to Countries
      </button>

      {/* COUNTRY HEADER */}
      <div
        className={
          'details-header' +
          (isIndia ? ' india-details-header' : '')
        }
      >
        <h1>{country.name}</h1>

        <p>
          {isIndia
            ? 'Incredible India — Discover its heritage, culture and destinations.'
            : 'Discover destinations, culture and fascinating facts.'}
        </p>
      </div>

      {/* COUNTRY INFORMATION */}
      <div className="details-content">

        {/* COUNTRY FLAG */}
        <div className="details-flag">
          <img
            src={country.flag}
            alt={
              country.flagAlt ||
              `Flag of ${country.name}`
            }
          />
        </div>

        {/* INFORMATION PANEL */}
        <div className="details-info">

          <h2>Country Information</h2>

          <p>
            <Flag size={18} />
            <strong>Official Name:</strong>{' '}
            {country.officialName || country.name}
          </p>

          <p>
            <Building2 size={18} />
            <strong>Capital:</strong>{' '}
            {country.capital || 'N/A'}
          </p>

          <p>
            <Globe2 size={18} />
            <strong>Region:</strong>{' '}
            {country.region || 'N/A'}
          </p>

          <p>
            <MapPin size={18} />
            <strong>Subregion:</strong>{' '}
            {country.subregion || 'N/A'}
          </p>

          <p>
            <Users size={18} />
            <strong>Population:</strong>{' '}
            {country.population == null
              ? 'N/A'
              : numberFormat.format(country.population)}
          </p>

          <p>
            <Ruler size={18} />
            <strong>Area:</strong>{' '}
            {country.area == null
              ? 'N/A'
              : `${numberFormat.format(country.area)} km²`}
          </p>

          <p>
            <Languages size={18} />
            <strong>Languages:</strong>{' '}
            {formatList(country.languages)}
          </p>

          <p>
            <Coins size={18} />
            <strong>Currencies:</strong>{' '}
            {formatCurrencies(country.currencies)}
          </p>

          <p>
            <Clock3 size={18} />
            <strong>Timezones:</strong>{' '}
            {formatList(country.timezones)}
          </p>

          <p>
            <Globe2 size={18} />
            <strong>Border Countries:</strong>{' '}
            {formatList(country.borders)}
          </p>

          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button"
          >
            <MapPin size={18} />
            View on Google Maps
          </a>

        </div>
      </div>

      {/* TOURIST PLACES */}
      <section
        className="tourist-section"
        aria-label={`Tourist places in ${country.name}`}
      >

        <div className="tourist-section-heading">
          <Landmark size={24} />

          <div>
            <h2>
              Top Tourist Places in {country.name}
            </h2>

            <p>
              Explore popular attractions and landmarks.
            </p>
          </div>
        </div>

        {places.length > 0 ? (

          <div className="tourist-grid">

            {places.map((place, index) => (

              <article
                className="tourist-card"
                key={place.id}
              >

                {place.image && (
                  <div className="tourist-image">
                    <img
                      src={place.image}
                      alt={`${place.name}, ${place.city}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}

                <div className="tourist-card-content">

                  <span className="tourist-number">
                    Destination {index + 1}
                  </span>

                  <h3>{place.name}</h3>

                  <p className="tourist-location">
                    <MapPin size={16} />
                    {place.city}
                    {place.state ? `, ${place.state}` : ''}
                  </p>

                  <p className="tourist-description">
                    {place.description}
                  </p>

                  <a
                    href={getTouristPlaceMapUrl(place)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="secondary-button"
                  >
                    <ExternalLink size={16} />
                    View on Map
                  </a>

                </div>
              </article>

            ))}

          </div>

        ) : (

          <div className="state-panel">
            <h3>Travel guide coming soon</h3>

            <p>
              Tourist destinations for {country.name}{' '}
              will be added soon.
            </p>
          </div>

        )}

      </section>

    </section>
  );
}